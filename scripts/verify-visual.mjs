import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "@playwright/test";

const baseURL = process.env.PORTFOLIO_CAPTURE_URL ?? "http://127.0.0.1:3000";
const outputDirectory = resolve(process.cwd(), "test-results/visual-sweep");
const installedChrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const browserPath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? (existsSync(installedChrome) ? installedChrome : undefined);
const cases = [
  { id: "desktop-1440-dpr1", width: 1440, height: 900, dpr: 1, cinematic: true },
  { id: "desktop-1280-dpr2", width: 1280, height: 800, dpr: 2, cinematic: true },
  { id: "desktop-1600-dpr1_5", width: 1600, height: 900, dpr: 1.5, cinematic: true },
  { id: "tablet-834-dpr2", width: 834, height: 1112, dpr: 2, cinematic: false },
  { id: "mobile-390-dpr3", width: 390, height: 844, dpr: 3, cinematic: false },
  { id: "mobile-320-dpr2", width: 320, height: 740, dpr: 2, cinematic: false },
];

await mkdir(outputDirectory, { recursive: true });
const browser = await chromium.launch({ headless: true, executablePath: browserPath });
const results = [];

try {
  for (const scenario of cases) {
    const page = await browser.newPage({
      viewport: { width: scenario.width, height: scenario.height },
      deviceScaleFactor: scenario.dpr,
    });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto(baseURL, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(160);

    const initial = await page.evaluate(() => {
      const box = (selector) => {
        const element = document.querySelector(selector);
        if (!element) return null;
        const { x, y, width, height } = element.getBoundingClientRect();
        return { x, y, width, height };
      };
      const visibleBox = (selector) => {
        const element = [...document.querySelectorAll(selector)].find((candidate) => getComputedStyle(candidate).display !== "none");
        if (!element) return null;
        const { x, y, width, height } = element.getBoundingClientRect();
        return { x, y, width, height };
      };
      return {
        viewport: { width: innerWidth, height: innerHeight, dpr: devicePixelRatio },
        documentWidth: document.documentElement.scrollWidth,
        heroHeading: box("#hero-title"),
        heroEyebrow: visibleBox(".hero-eyebrow__text"),
        heroDescription: visibleBox(".hero-description"),
        heroArt: box(".hero-art"),
        laptopScreen: box(".laptop-fallback__screen-frame"),
        laptopScreenCopy: box(".laptop-fallback__screen-copy"),
        heroAction: box(".hero-actions a"),
      };
    });
    assert.ok(initial.documentWidth <= scenario.width, `${scenario.id}: horizontal page overflow (${initial.documentWidth}px)`);
    await page.screenshot({ path: resolve(outputDirectory, `${scenario.id}-home.png`), animations: "disabled" });

    let projects;
    let motionStates = [];
    if (scenario.cinematic) {
      await page.evaluate(() => {
        document.documentElement.style.scrollBehavior = "auto";
        const section = document.querySelector("#projects");
        if (!section) throw new Error("Projects section not found.");
        scrollTo(0, scrollY + section.getBoundingClientRect().top);
      });
      await page.waitForFunction(() => Math.abs(document.querySelector("#projects").getBoundingClientRect().top) < 1);
      await page.waitForTimeout(120);
      projects = await page.locator("#projects").evaluate((section) => {
        const rect = (element) => {
          const { x, y, width, height } = element.getBoundingClientRect();
          return { x, y, width, height };
        };
        return {
          eyebrowMarker: rect(section.querySelector(".projects-intro__eyebrow-marker")),
          marker: rect(section.querySelector(".projects-intro .section-marker")),
          eyebrow: rect(section.querySelector(".projects-intro > .eyebrow")),
          heading: rect(section.querySelector(".projects-intro__title-row h2")),
          description: rect(section.querySelector(".projects-intro__description")),
          count: rect(section.querySelector(".projects-intro__count")),
          dividerY: (() => {
            const { bottom } = section.querySelector(".projects-intro__title-row").getBoundingClientRect();
            return bottom;
          })(),
          firstCard: rect(section.querySelector(".project-card")),
          secondCard: rect(section.querySelectorAll(".project-card")[1]),
        };
      });
      await page.screenshot({ path: resolve(outputDirectory, `${scenario.id}-projects.png`), animations: "disabled" });

      if (scenario.id === "desktop-1440-dpr1") {
        assert.ok(Math.abs(projects.heading.x - 73) <= 1.5, `Figma heading x expected 73, got ${projects.heading.x}`);
        assert.ok(Math.abs(projects.heading.y - 229) <= 1.5, `Figma heading y expected 229, got ${projects.heading.y}`);
        assert.ok(Math.abs(projects.dividerY - 533) <= 1.5, `Figma divider y expected 533, got ${projects.dividerY}`);
        assert.ok(Math.abs(projects.firstCard.y - 556) <= 1.5, `Figma first card y expected 556, got ${projects.firstCard.y}`);
        assert.ok(Math.abs(projects.firstCard.height - 251) <= 1, `Figma card height expected 251, got ${projects.firstCard.height}`);
        assert.ok(Math.abs(projects.secondCard.x - 727) <= 1, `Figma second card x expected 727, got ${projects.secondCard.x}`);
      }

      const scene = await page.locator(".experience-sequence").evaluate((sequence) => {
        const stage = sequence.querySelector(".experience-stage");
        if (!stage) throw new Error("Cinematic stage not found.");
        const start = sequence.getBoundingClientRect().top + scrollY;
        const end = stage.getBoundingClientRect().bottom + scrollY;
        return { start, scrollRange: end - innerHeight - start };
      });
      const sceneReady = await page.locator(".experience-stage__sticky").evaluate((element) => element.classList.contains("is-scene-ready"));
      for (const progress of [0.82, 0.91, 0.98, 1]) {
        await page.evaluate(({ start, scrollRange, progress }) => scrollTo(0, start + scrollRange * progress), { ...scene, progress });
        await page.waitForTimeout(780);
        const alignment = await page.evaluate(() => {
          const actual = document.querySelector("#projects-heading").getBoundingClientRect();
          const mirror = document.querySelector("#handoff-heading").getBoundingClientRect();
          return {
            actual: { x: actual.x, y: actual.y, width: actual.width, height: actual.height },
            mirror: { x: mirror.x, y: mirror.y, width: mirror.width, height: mirror.height },
          };
        });
        for (const key of ["x", "y", "width", "height"]) {
          assert.ok(Math.abs(alignment.actual[key] - alignment.mirror[key]) < 0.75,
            `${scenario.id} at ${progress}: live and mirrored Projects ${key} differ (${alignment.actual[key]} vs ${alignment.mirror[key]})`);
        }
        motionStates.push({ progress, alignment });
        await page.screenshot({
          path: resolve(outputDirectory, `${scenario.id}-handoff-${Math.round(progress * 100)}.png`),
          animations: "disabled",
        });
        if (progress === 1) {
          await page.waitForFunction(() => [".experience-stage__glow", ".experience-stage__backdrop", ".experience-canvas"]
            .every((selector) => Number.parseFloat(getComputedStyle(document.querySelector(selector)).opacity) <= 0.01), null, { timeout: 3000 });
          await page.screenshot({ path: resolve(outputDirectory, `${scenario.id}-projects.png`), animations: "disabled" });
        }
      }
      const handoffFade = await page.evaluate(() => Object.fromEntries(
        [".experience-stage__glow", ".experience-stage__backdrop", ".experience-canvas"]
          .map((selector) => [selector, Number.parseFloat(getComputedStyle(document.querySelector(selector)).opacity)]),
      ));
      for (const [layer, opacity] of Object.entries(handoffFade)) {
        assert.ok(opacity <= 0.01, `Cinematic handoff should fully fade ${layer}, got opacity ${opacity}`);
      }
      motionStates = { sceneReady, samples: motionStates, handoffFade };
    }

    results.push({ ...scenario, initial, projects, motionStates });
    await page.close();
  }
} finally {
  await browser.close();
}

const evidencePath = resolve(process.cwd(), "audit/evidence/round03/visual-sweep.json");
await writeFile(evidencePath, `${JSON.stringify({ screenshots: outputDirectory, results }, null, 2)}\n`, "utf8");
console.log(`Visual sweep passed. Measurements recorded in ${evidencePath}`);
