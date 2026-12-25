import { expect, test, type Page } from "@playwright/test";
import { projects } from "../../lib/projects";
import { socialLinks } from "../../lib/site";
import { seek, settled, timelineState, type Scene } from "./film";

const opacity = (page: Page, selector: string) =>
  expect.poll(() => page.locator(selector).first().evaluate((element) => Number(getComputedStyle(element).opacity)));

/** The engine writes its first values after hydration. */
async function openHome(page: Page, path = "/") {
  await page.goto(path);
  await expect(page.locator(".reel")).toHaveAttribute("style", /--out/);
}

test.describe("film", () => {
  test("opens on the studio and plays without errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
    await openHome(page);
    await expect(page.getByRole("heading", { level: 1, name: "Sakith Wijesinghe" })).toBeVisible();
    await expect(page.locator(".portrait")).toBeVisible();
    // The plane lands on the contact button at the end of the opening.
    await expect(page.locator(".talk")).toHaveAttribute("data-arrived", "", { timeout: 15_000 });
    expect(errors).toEqual([]);
  });

  test("scrolls through every scene in order", async ({ page }) => {
    await openHome(page);
    await seek(page, ["hero", 1]);
    await opacity(page, ".actions").toBe(1);
    await opacity(page, ".opening").toBe(0);
    await expect(page.getByRole("heading", { name: "Software Developer." })).toBeInViewport();
    await seek(page, ["about", 2]);
    await opacity(page, ".tech li:last-child").toBe(1);
    await expect(page.locator(".site-nav a[aria-current]")).toHaveText("About");
    for (const [index, project] of projects.entries()) {
      await seek(page, ["reel", index]);
      await expect(page.locator(".work-row.chosen h3")).toContainText(project.title);
      await expect(page.locator(".preview.active")).toHaveCount(1);
    }
    await seek(page, ["reel", 3.5]);
    await opacity(page, "#contact").toBe(1);
    await opacity(page, "#projects").toBe(0);
    await expect(page.locator(".email")).toHaveAttribute("data-landed", "");
    await expect(page.locator(".site-nav a[aria-current]")).toHaveText("Contact");
  });

  test("plays identically in reverse", async ({ page }) => {
    test.slow();
    await openHome(page);
    const stops: Scene[] = [["hero", 0.5], ["about", 0.85], ["about", 1.4], ["reel", 2.4], ["reel", 3]];
    const settle = async () => {
      await settled(page);
      return JSON.stringify(await timelineState(page));
    };
    const forward: string[] = [];
    for (const stop of stops) { await seek(page, stop); forward.push(await settle()); }
    await seek(page, ["reel", 3.5]);
    for (const [i, stop] of [...stops.entries()].reverse()) {
      await seek(page, stop);
      expect(await settle(), `reverse at ${stop.join(" ")}`).toBe(forward[i]);
    }
  });

  test("keeps hidden scenes out of the tab order", async ({ page }) => {
    await openHome(page);
    await expect(page.locator("#contact")).toHaveJSProperty("inert", true);
    await expect(page.locator("#profile")).toHaveJSProperty("inert", true);
    await seek(page, ["reel", 3.5]);
    await expect(page.locator("#contact")).toHaveJSProperty("inert", false);
    await expect(page.locator("#projects")).toHaveJSProperty("inert", true);
  });

  test("honours a deep link to a scene", async ({ page }) => {
    await openHome(page, "/#contact");
    await expect(page.getByRole("heading", { name: "Let’s talk." })).toBeInViewport();
    await expect(page.locator(".email")).toHaveAttribute("data-landed", "");
  });
});

test.describe("navigation", () => {
  test("header links travel to scenes and move keyboard focus", async ({ page, isMobile }) => {
    test.skip(isMobile, "Desktop navigation.");
    await openHome(page);
    await page.locator(".site-nav a", { hasText: "Projects" }).press("Enter");
    await expect(page).toHaveURL(/#projects$/);
    await expect(page.locator("#projects")).toBeFocused({ timeout: 10_000 });
    await expect(page.getByRole("heading", { name: "Selected work" })).toBeInViewport();
  });

  test("the menu opens, closes with Escape and navigates on a phone", async ({ page, isMobile }) => {
    test.skip(!isMobile, "Phone navigation.");
    await openHome(page);
    const menu = page.getByRole("button", { name: "Navigation menu" });
    await menu.tap();
    await expect(page.locator(".site-nav a").first()).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
    await expect(page.locator(".site-nav")).toBeHidden();
    await menu.tap();
    await page.locator(".site-nav a", { hasText: "Contact" }).tap();
    await expect(page.locator(".site-nav")).toBeHidden();
    await expect(page.locator(".email")).toHaveAttribute("data-landed", "", { timeout: 10_000 });
  });

  test("contact and profile links point to the real destinations", async ({ page }) => {
    await openHome(page);
    await expect(page.locator(".email")).toHaveAttribute("href", "mailto:sakithrw@gmail.com");
    for (const link of socialLinks) {
      const anchor = page.locator(".social a", { hasText: link.label });
      await expect(anchor).toHaveAttribute("href", link.href);
      await expect(anchor).toHaveAttribute("rel", "noopener noreferrer");
    }
  });
});

test.describe("projects", () => {
  test("choosing a title selects it, and choosing it again opens its details", async ({ page }) => {
    await openHome(page);
    await seek(page, ["reel", 0.1]);
    const title = page.getByRole("button", { name: /Auto Downloader/ }).first();
    await title.click();
    await expect(title).toHaveAttribute("aria-expanded", "true");
    await title.click();
    const dialog = page.getByRole("dialog", { name: "Auto Downloader" });
    await expect(dialog).toBeVisible();
    await dialog.getByRole("switch").click();
    await expect(dialog.getByRole("status")).toHaveText("Archive.zip · Demo complete");
    await expect(dialog.getByRole("link", { name: "View on GitHub" })).toHaveAttribute("href", projects[1].sourceUrl!);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(title).toBeFocused();
  });

  test("CodexSwitch and Seek details are interactive", async ({ page }) => {
    await openHome(page);
    await seek(page, ["reel", 0.1]);
    await page.getByRole("button", { name: "Explore CodexSwitch" }).click();
    await page.getByRole("button", { name: "New profile" }).click();
    await expect(page.getByAltText("CodexSwitch new profile form")).toBeVisible();
    await page.getByRole("button", { name: "Close project" }).click();
    await seek(page, ["reel", 1.9]);
    await page.getByRole("button", { name: "Explore Seek" }).click();
    await page.getByRole("slider", { name: "Lens position" }).fill("70");
    await expect(page.locator(".seek-demo")).toHaveAttribute("style", /--pos:\s*70%/);
    await page.getByRole("link", { name: "Read case study" }).click();
    await expect(page).toHaveURL("/projects/seek");
  });

  for (const project of projects) {
    test(`${project.title} has a case study with its verified facts`, async ({ page }) => {
      await page.goto(`/projects/${project.slug}`);
      await expect(page.getByRole("heading", { level: 1, name: project.title })).toBeVisible();
      await expect(page.getByText(project.previewNote)).toBeVisible();
      for (const detail of project.verifiedDetails) await expect(page.getByText(detail, { exact: true })).toBeVisible();
      await expect(page.getByRole("link", { name: "View on GitHub" })).toHaveCount(project.sourceUrl ? 1 : 0);
      if (project.release) await expect(page.getByRole("link", { name: project.release.label })).toHaveAttribute("href", project.release.url);
      await page.getByRole("link", { name: "All projects" }).click();
      await expect(page).toHaveURL("/#projects");
      await expect(page.getByRole("heading", { name: "Selected work" })).toBeInViewport();
    });
  }

  test("an unknown project shows the 404 page", async ({ page }) => {
    const response = await page.goto("/projects/unknown");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Page not found." })).toBeVisible();
  });
});

test.describe("resilience", () => {
  test("reduced motion becomes a plain, complete page", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await openHomeStill(page);
    for (const name of ["Software Developer.", "Who I am", "Selected work", "Let’s talk."]) {
      const heading = page.getByRole("heading", { name });
      await heading.scrollIntoViewIfNeeded();
      await expect(heading).toBeInViewport();
    }
    await expect(page.locator("#flight")).toBeHidden();
    await expect(page.locator("#contact")).toHaveJSProperty("inert", false);
    await page.getByRole("button", { name: /Seek/ }).first().click();
    await expect(page.locator(".work-row.chosen h3")).toContainText("Seek");
  });

  test("the film rebuilds when the motion preference changes", async ({ page }) => {
    await openHome(page);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.locator("#contact")).toHaveJSProperty("inert", false);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await expect(page.locator("#contact")).toHaveJSProperty("inert", true);
  });

  test("content is readable without JavaScript", async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Software Developer." })).toBeVisible();
    await expect(page.locator(".email")).toBeVisible();
    await context.close();
  });

  test("no layout overflows sideways", async ({ page, isMobile }) => {
    test.skip(isMobile, "The width sweep runs once, on desktop.");
    for (const path of ["/", ...projects.map((project) => `/projects/${project.slug}`)]) {
      await page.goto(path);
      for (const [width, height] of [[320, 640], [390, 844], [768, 1024], [1024, 768], [1440, 900], [844, 390]]) {
        await page.setViewportSize({ width, height });
        await expect
          .poll(() => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), { message: `${path} at ${width}px` })
          .toBeLessThanOrEqual(0);
      }
    }
  });
});

async function openHomeStill(page: Page) {
  await page.goto("/");
  await expect(page.locator(".reel")).toHaveAttribute("style", /--progress/);
}
