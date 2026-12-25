// Captures every scene at desktop, tablet and phone sizes and checks that no
// scroll position between them renders an empty stage. The site must be running.
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "@playwright/test";

const baseURL = process.env.PORTFOLIO_CAPTURE_URL ?? "http://127.0.0.1:3000";
const output = resolve(process.cwd(), "test-results/visual-sweep");
const installedChrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? (existsSync(installedChrome) ? installedChrome : undefined);
const views = [
  { id: "film", width: 1600, height: 730 },
  { id: "desktop", width: 1440, height: 900 },
  { id: "tablet", width: 820, height: 1180, mobile: true },
  { id: "phone", width: 390, height: 844, mobile: true },
];
const STEPS = 28;

await mkdir(output, { recursive: true });
const browser = await chromium.launch({ headless: true, executablePath });
try {
  await Promise.all(views.map(async ({ id, width, height, mobile = false }) => {
    const page = await browser.newPage({ viewport: { width, height }, isMobile: mobile, hasTouch: mobile });
    await page.goto(baseURL, { waitUntil: "networkidle" });
    await page.waitForTimeout(4200);
    for (let step = 0; step <= STEPS; step++) {
      await page.evaluate((t) => scrollTo({ top: t * (document.documentElement.scrollHeight - innerHeight), behavior: "instant" }), step / STEPS);
      await page.waitForTimeout(700);
      const png = await page.screenshot({ path: resolve(output, `${id}-${String(step).padStart(2, "0")}.png`), scale: "css" });
      const lit = await page.evaluate(async (base64) => {
        const image = new Image();
        image.src = `data:image/png;base64,${base64}`;
        await image.decode();
        const canvas = Object.assign(document.createElement("canvas"), { width: 160, height: 90 });
        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, 160, 90);
        const { data } = context.getImageData(0, 0, 160, 90);
        let count = 0;
        for (let i = 160 * 10 * 4; i < data.length; i += 4) if (data[i] > 48) count++;
        return count / (160 * 80);
      }, png.toString("base64"));
      assert.ok(lit > 0.02, `${id} is nearly empty at step ${step} (${(lit * 100).toFixed(1)}% lit)`);
    }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    assert.ok(overflow <= 0, `${id} overflows by ${overflow}px`);
    await page.close();
  }));
  console.log(`Visual sweep passed: ${views.length} sizes, ${STEPS + 1} positions each. Screenshots are in ${output}`);
} finally {
  await browser.close();
}
