import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "@playwright/test";

const baseURL = process.env.PORTFOLIO_CAPTURE_URL ?? "http://127.0.0.1:3000";
const viewport = { width: 1440, height: 900 };
const outputDirectory = resolve(process.cwd(), "public/assets");
const imagePath = resolve(outputDirectory, "projects-header.png");
const metadataPath = resolve(outputDirectory, "projects-header.json");
const installedChrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const browserPath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? (existsSync(installedChrome) ? installedChrome : undefined);

try {
  const response = await fetch(baseURL);
  if (!response.ok) throw new Error(`The local site returned HTTP ${response.status}.`);
} catch (error) {
  throw new Error(`Start the site with npm run dev before capturing its Projects heading at ${baseURL}.`, { cause: error });
}

await mkdir(outputDirectory, { recursive: true });
const browser = await chromium.launch({
  headless: true,
  executablePath: browserPath,
});

try {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(baseURL, { waitUntil: "networkidle" });
  await page.evaluate(async () => {
    await document.fonts.ready;
    const projects = document.querySelector("#projects");
    if (!projects) throw new Error("The #projects section is missing.");
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, window.scrollY + projects.getBoundingClientRect().top);
  });
  await page.locator("#projects").waitFor({ state: "visible" });
  await page.waitForTimeout(80);

  const geometry = await page.locator("#projects").evaluate((section) => {
    const heading = section.querySelector(".projects-intro__title-row h2");
    if (!heading) throw new Error("The selected work heading is missing.");
    const headingRect = heading.getBoundingClientRect();
    const sectionRect = section.getBoundingClientRect();
    return {
      heading: heading.textContent?.replace(/\s+/g, " ").trim() ?? "",
      headingBox: { x: headingRect.x, y: headingRect.y, width: headingRect.width, height: headingRect.height },
      sectionTop: sectionRect.top,
    };
  });

  if (Math.abs(geometry.sectionTop) > 1) throw new Error(`Projects should begin at the viewport top; found ${geometry.sectionTop}px.`);
  await page.screenshot({ path: imagePath, type: "png", animations: "disabled" });
  const imageHash = createHash("sha256").update(await readFile(imagePath)).digest("hex");
  await writeFile(metadataPath, `${JSON.stringify({ viewport, ...geometry, imageHash }, null, 2)}\n`, "utf8");
  console.log(`Captured ${imagePath} at ${viewport.width}×${viewport.height}.`);
  console.log(`Projects heading at x=${geometry.headingBox.x}, y=${geometry.headingBox.y}; SHA-256 ${imageHash}.`);
} finally {
  await browser.close();
}
