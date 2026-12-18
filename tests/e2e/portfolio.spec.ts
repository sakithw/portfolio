import { expect, test } from "@playwright/test";

test("home page exposes its sections and clearly labeled project previews", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1, name: /sakith wijesinghe/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Selected work" })).toBeAttached();
  await expect(page.getByRole("heading", { name: /University of Moratuwa/i })).toBeVisible();
  await expect(page.locator('.project-card[href="/projects/seek"]')).toHaveAttribute("href", "/projects/seek");
  await expect(page.getByText(/concept ui \/ not an app screenshot/i)).toBeVisible();
  await expect(page.getByText(/packaged extension icon \/ no popup capture/i)).toBeVisible();
  await expect(page.locator(".project-card__preview img")).toBeVisible();
  await expect.poll(() => page.locator(".folio-still").evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  const lab = page.getByRole("region", { name: /Engineering lab/ });
  const systemsFlow = lab.locator(".architecture-lab__flow");
  await expect(systemsFlow.getByRole("button")).toHaveCount(4);
  await systemsFlow.getByRole("button", { name: /React Three Fiber/i }).click();
  await expect(lab.getByText(/one demand-rendered canvas/i)).toBeVisible();
  const reducedMotion = lab.locator(".architecture-lab__profile-options").getByRole("button", { name: "Reduced motion" });
  await reducedMotion.focus();
  await reducedMotion.press("Space");
  await expect(lab.getByText(/canvas is not mounted/i)).toBeVisible();
  await expect(lab.getByText(/do not detect your device or switch the live page/i)).toBeVisible();
});

test("Technical notes switches factual project evidence and keeps a direct case-study link", async ({ page }) => {
  await page.goto("/");
  const explorer = page.getByRole("region", { name: /technical notes/i });
  const downloader = explorer.getByRole("button", { name: /auto downloader/i });
  await downloader.click();

  await expect(downloader).toHaveAttribute("aria-pressed", "true");
  await expect(explorer.getByText(/published on github as v1.0.0/i)).toBeVisible();
  await expect(explorer.getByRole("list", { name: /auto downloader technologies/i }).getByText("Manifest V3")).toBeVisible();
  await expect(explorer.getByRole("link", { name: /open auto downloader case study/i })).toHaveAttribute("href", "/projects/auto-downloader");
  const seek = explorer.getByRole("button", { name: /seek/i });
  await seek.focus();
  await seek.press("Enter");
  await expect(seek).toHaveAttribute("aria-pressed", "true");
  await expect(explorer.getByText(/preview 1\.0\.0-preview\.6/i)).toBeVisible();
});

test("Journey project milestones link to their verified case studies", async ({ page }) => {
  await page.goto("/");
  const journey = page.locator("#journey");
  await expect(journey.getByRole("link", { name: /windows file search/i })).toHaveAttribute("href", "/projects/seek");
  await expect(journey.getByRole("link", { name: /auto downloader/i })).toHaveAttribute("href", "/projects/auto-downloader");
});

test("command palette opens with the keyboard, filters, and navigates", async ({ page, isMobile }) => {
  await page.goto("/");
  const dialog = page.getByRole("dialog", { name: "Find your way around." });
  if (!isMobile) {
    // The desktop shortcut is registered after React hydrates. Opening and closing
    // the actual control gives the browser a deterministic hydration boundary.
    await page.getByRole("button", { name: "Open command palette" }).click();
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();
  }
  if (isMobile) {
    const menuButton = page.locator(".mobile-menu-trigger");
    await menuButton.click();
    await expect(menuButton).toHaveAttribute("aria-expanded", "true");
    await menuButton.click();
  }
  await page.keyboard.press("Control+k");

  await expect(dialog).toBeVisible();
  const searchbox = dialog.getByRole("searchbox");
  await searchbox.fill("auto");
  await expect(dialog.getByRole("option")).toHaveCount(1);
  await searchbox.press("ArrowDown");
  await searchbox.press("Enter");
  await expect(page).toHaveURL(/\/projects\/auto-downloader$/);
});

test("command palette closes with Escape and returns focus to its trigger", async ({ page, isMobile }) => {
  test.skip(isMobile, "The palette trigger is not part of the mobile navigation layout.");
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open command palette" });
  await trigger.click();

  const dialog = page.getByRole("dialog", { name: "Find your way around." });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
});

test("Enter on the palette close button stays on the current page", async ({ page, isMobile }) => {
  test.skip(isMobile, "Uses the desktop palette trigger.");
  await page.goto("/");
  await page.locator(".palette-trigger").click();
  await page.getByRole("button", { name: "Close command palette" }).press("Enter");
  await expect(page.locator(".command-dialog")).not.toBeVisible();
  await expect(page.locator(".palette-trigger")).toBeFocused();
  await expect(page).toHaveURL("/");
});

test("skip link is keyboard reachable and reaches the main content", async ({ page }, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const skipLink = page.getByRole("link", { name: "Skip to content" });
  if (testInfo.project.name === "desktop-webkit") {
    // Playwright WebKit uses Safari's default tab-stop policy, which skips links until full keyboard access is enabled.
    await skipLink.focus();
  } else {
    await page.keyboard.press("Tab");
  }
  await expect(skipLink).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main-content$/);
});

test("reduced motion keeps semantic Projects available without loading a WebGL scene", async ({ page, isMobile }) => {
  test.skip(isMobile, "Desktop reduced-motion behavior is checked in the desktop browser project.");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  await expect(page.locator(".experience-stage")).toBeHidden();
  await expect(page.locator(".experience-canvas canvas")).toHaveCount(0);
  await expect(page.locator(".hero-art .folio-still")).toHaveCSS("animation-name", "none");
  expect(
    await page.locator(".hero-art").evaluate((element) => getComputedStyle(element, "::after").animationName),
  ).toBe("none");
  await expect(page.getByRole("heading", { name: "Selected work" })).toBeVisible();
  await expect(page.locator('.project-card[href="/projects/seek"]')).toBeVisible();
});

test("desktop folio scene remains a single canvas from the hero through the Projects handoff", async ({ page, isMobile }) => {
  test.skip(isMobile, "The continuous WebGL scene is limited to large fine-pointer viewports.");
  await page.goto("/");

  const stage = page.locator(".experience-stage__sticky");
  await expect(stage).toHaveClass(/is-scene-ready/);
  await expect(page.locator(".hero-art .folio-still")).toHaveCSS("visibility", "hidden");
  await expect(page.locator(".experience-canvas-host canvas")).toHaveCount(1);

  const canvasHost = page.locator(".experience-canvas-host");
  for (const scrollY of [0, 360, 900, 1350]) {
    await page.evaluate((position) => window.scrollTo(0, position), scrollY);
    await expect.poll(() => canvasHost.evaluate((element) => Math.round(element.getBoundingClientRect().top))).toBe(0);
    await expect(page.locator(".experience-canvas-host canvas")).toHaveCount(1);
  }

  await page.evaluate(() => window.scrollTo(0, 360));
  await expect.poll(() => canvasHost.evaluate((element) => Math.round(element.getBoundingClientRect().top))).toBe(0);
  await expect(page.locator(".experience-canvas-host canvas")).toHaveCount(1);
  await page.reload();
  await expect(stage).toHaveClass(/is-scene-ready/);
  await expect(page.locator(".experience-canvas-host canvas")).toHaveCount(1);
});

test("Projects content crossfades from the folio texture at the handoff", async ({ page, isMobile }) => {
  test.skip(isMobile, "The textured handoff is limited to capable desktop viewports.");
  await page.goto("/");
  await expect(page.locator(".experience-stage__sticky")).toHaveClass(/is-scene-ready/);
  await page.evaluate(() => { document.documentElement.style.scrollBehavior = "auto"; });

  const projects = page.locator(".experience-projects");
  const range = await page.evaluate(() => {
    const sequence = document.querySelector(".experience-sequence")!;
    const stage = sequence.querySelector(".experience-stage")!;
    const start = sequence.getBoundingClientRect().top + window.scrollY;
    const end = stage.getBoundingClientRect().bottom + window.scrollY - window.innerHeight;
    return { start, range: end - start };
  });

  await page.evaluate(({ start, range }) => window.scrollTo(0, start + range * 0.75), range);
  await expect(projects).toHaveCSS("opacity", "0");
  await expect(projects).toHaveCSS("pointer-events", "none");
  await page.evaluate(({ start, range }) => window.scrollTo(0, start + range * 0.98), range);
  await expect.poll(() => projects.evaluate((element) => Number.parseFloat(getComputedStyle(element).opacity))).toBeGreaterThan(0.8);
  await expect(projects).toHaveCSS("pointer-events", "none");
  await page.evaluate(({ start, range }) => window.scrollTo(0, start + range), range);
  await expect.poll(() => projects.evaluate((element) => Number.parseFloat(getComputedStyle(element).opacity))).toBe(1);
  await expect(projects).toHaveCSS("pointer-events", "auto");
  await expect(page.getByRole("heading", { name: "Selected work" })).toBeVisible();
});

test("Work cards accept clicks at the handoff and survive case-study returns", async ({ page, isMobile }) => {
  await page.goto("/");
  await page.locator(".hero-actions a").first().click();
  const projects = page.locator("#projects");
  for (const slug of ["seek", "auto-downloader"]) {
    await expect.poll(() => projects.evaluate(el => Math.abs(el.getBoundingClientRect().top))).toBeLessThan(1);
    const card = projects.locator(`a.project-card[href="/projects/${slug}"]`);
    if (!isMobile) {
      await expect.poll(() => card.evaluate(el => {
        const rect = el.getBoundingClientRect();
        return el.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2));
      })).toBe(true);
    }
    await card.click();
    await expect(page).toHaveURL(`/projects/${slug}`);
    await page.locator(".project-detail__back").click();
    await expect(page).toHaveURL("/#projects");
  }
  await expect.poll(() => projects.evaluate(el => Math.abs(el.getBoundingClientRect().top))).toBeLessThan(1);
});

test("rapid interrupted forward and reverse scroll keeps the same folio canvas", async ({ page, isMobile }) => {
  test.skip(isMobile, "The continuous WebGL sequence is limited to capable desktop viewports.");
  await page.goto("/");
  await expect(page.locator(".experience-stage__sticky")).toHaveClass(/is-scene-ready/);

  const canvas = await page.locator(".experience-canvas-host canvas").elementHandle();
  expect(canvas).not.toBeNull();
  const positions = [0, 520, 1280, 880, 1600, 360, 1510, 0];
  for (const position of positions) await page.evaluate((y) => window.scrollTo(0, y), position);

  await expect.poll(() => canvas!.evaluate((element) => element.isConnected)).toBe(true);
  await expect(page.locator(".experience-canvas-host canvas")).toHaveCount(1);
  await expect(page.getByRole("heading", { name: "Selected work" })).toBeAttached();
});

test("the WebGL scene follows desktop capability changes after resizing", async ({ page, isMobile }) => {
  test.skip(isMobile, "Capability changes are checked from a desktop viewport.");
  await page.goto("/");

  await expect(page.locator(".experience-canvas-host canvas")).toHaveCount(1);
  await page.setViewportSize({ width: 1024, height: 768 });
  await expect(page.locator(".experience-canvas-host canvas")).toHaveCount(0);
  await expect(page.locator(".hero-art .folio-still")).toBeVisible();

  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator(".experience-canvas-host canvas")).toHaveCount(1);
  await expect(page.locator(".experience-sequence")).toHaveClass(/experience-sequence--scene-ready/);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".experience-canvas-host canvas")).toHaveCount(0);
  await expect(page.locator(".experience-stage")).toBeHidden();
  await expect(page.locator(".hero-art .folio-still")).toBeVisible();

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator(".experience-canvas-host canvas")).toHaveCount(1);
  await expect(page.locator(".experience-sequence")).toHaveClass(/experience-sequence--scene-ready/);
});

test("unsupported WebGL uses the static folio fallback and keeps Projects usable", async ({ page, isMobile }) => {
  test.skip(isMobile, "WebGL fallback behavior is checked in the desktop browser project.");
  await page.addInitScript(`
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(contextType, ...args) {
      if (["webgl", "webgl2", "experimental-webgl"].includes(String(contextType))) return null;
      return getContext.apply(this, [contextType, ...args]);
    };
  `);
  await page.goto("/");

  await expect(page.locator(".experience-canvas canvas")).toHaveCount(0);
  await expect(page.locator(".folio-still")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Selected work" })).toBeVisible();
  await expect(page.locator('.project-card[href="/projects/seek"]')).toBeVisible();
});

test("WebGL context loss switches to the accessible static folio fallback", async ({ page, isMobile }) => {
  test.skip(isMobile, "The cinematic WebGL scene only runs on large fine-pointer viewports.");
  await page.goto("/");
  const stage = page.locator(".experience-stage__sticky");
  await expect(stage).toHaveClass(/is-scene-ready/);

  const canLoseContext = await page.locator(".experience-canvas canvas").evaluate((canvas: HTMLCanvasElement) => {
    const context = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    const extension = context?.getExtension("WEBGL_lose_context");
    if (!extension) return false;
    extension.loseContext();
    return true;
  });
  test.skip(!canLoseContext, "The browser does not expose WEBGL_lose_context.");

  await expect(stage).not.toHaveClass(/is-scene-ready/);
  await expect(page.locator(".experience-canvas canvas")).toHaveCount(0);
  await expect(page.locator(".folio-still")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Selected work" })).toBeVisible();
});

test("mobile navigation opens, navigates, and closes", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Mobile navigation is checked on the mobile viewport.");
  await page.goto("/");

  const trigger = page.getByRole("button", { name: "MENU +" });
  await trigger.click();
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
  await page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: /about/i }).click();
  await expect(page).toHaveURL(/#about$/);
  await expect(page.getByRole("button", { name: "MENU +" })).toHaveAttribute("aria-expanded", "false");
});

test("mobile menu keeps focus and releases the scroll lock on rotation", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Uses touch input.");
  await page.goto("/");
  const trigger = page.locator(".mobile-menu-trigger");
  await trigger.tap();
  await expect(page.locator("main")).toHaveJSProperty("inert", true);
  await page.locator(".mobile-menu nav a").last().press("Tab");
  await expect(trigger).toBeFocused();
  await page.setViewportSize({ width: 844, height: 390 });
  await expect(page.locator("body")).not.toHaveClass(/menu-open/);
  await expect(page.locator("main")).toHaveJSProperty("inert", false);
});

test("Seek details describe the verified local preview without inventing a public download", async ({ page }) => {
  await page.goto("/projects/seek");

  await expect(page.getByRole("heading", { level: 1, name: "Seek" })).toBeVisible();
  await expect(page.getByText(/concept ui \/ not an app screenshot/i)).toBeVisible();
  const technologyList = page.locator(".project-detail__technologies");
  await expect(technologyList.getByText("Everything SDK 2", { exact: true })).toBeVisible();
  await expect(technologyList.getByText("SQLite FTS5", { exact: true })).toBeVisible();
  await expect(page.getByText(/No public repository or release was found/i)).toBeVisible();
  await expect(page.getByRole("link", { name: /View GitHub source/i })).toHaveCount(0);
  const workflow = page.getByRole("region", { name: "Explore the workflow" });
  await expect(workflow.getByRole("button", { name: /optional local index/i })).toHaveAttribute("aria-pressed", "false");
  await workflow.getByRole("button", { name: /optional local index/i }).click();
  await expect(workflow.getByText(/There is no OCR/i)).toBeVisible();
});

test("Auto Downloader links its public source and v1.0.0 package", async ({ page }) => {
  await page.goto("/projects/auto-downloader");

  await expect(page.getByRole("heading", { level: 1, name: "Auto Downloader" })).toBeVisible();
  await expect(page.getByText(/Automation is off by default/i)).toBeVisible();
  await expect(page.getByText(/not affiliated with FitGirl Repacks or FuckingFast/i)).toBeVisible();
  await expect(page.getByText(/popup screenshot has not been captured/i)).toBeVisible();
  await expect(page.getByRole("link", { name: /View GitHub source/i })).toHaveAttribute(
    "href",
    "https://github.com/sakithw/FitGirl-FuckingFast-Auto-Downloader",
  );
  await expect(page.getByRole("link", { name: /Download v1.0.0/i })).toHaveAttribute(
    "href",
    "https://github.com/sakithw/FitGirl-FuckingFast-Auto-Downloader/releases/download/v1.0.0/FitGirl-FuckingFast-Auto-Downloader-v1.0.0.zip",
  );
  await expect(page.locator(".project-detail__preview img")).toBeVisible();
  const workflow = page.getByRole("region", { name: "Explore the workflow" });
  await workflow.getByRole("button", { name: /one guarded click/i }).click();
  await expect(workflow.getByText(/does not retry/i)).toBeVisible();
});

test("case studies fit a narrow phone and keep previews clear of captions", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Narrow phone layout.");
  await page.setViewportSize({ width: 320, height: 740 });
  for (const slug of ["seek", "auto-downloader"]) {
    await page.goto(`/projects/${slug}`);
    const layout = await page.evaluate(async () => {
      await document.fonts.ready;
      const preview = document.querySelector(".project-detail__preview .product-preview")!.getBoundingClientRect();
      const caption = document.querySelector(".project-detail__caption")!.getBoundingClientRect();
      return { width: document.documentElement.scrollWidth, gap: caption.top - preview.bottom };
    });
    expect(layout.width).toBeLessThanOrEqual(320);
    expect(layout.gap).toBeGreaterThan(0);
  }
});

test("layout stays within the tested responsive viewport widths", async ({ page, isMobile }) => {
  test.skip(isMobile, "The width sweep runs in desktop Chromium; mobile-specific behavior is tested separately.");
  await page.goto("/");

  for (const width of [320, 360, 390, 768, 834, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth), { message: `No horizontal overflow at ${width}px` })
      .toBeLessThanOrEqual(width);
  }
});

test("the folio clears the biography and Lab after the handoff", async ({ page, isMobile }) => {
  test.skip(isMobile, "The sticky folio is desktop only.");
  await page.goto("/");
  await expect(page.locator(".experience-stage__sticky")).toHaveClass(/is-scene-ready/);
  for (const selector of ["#about-heading", "#lab-heading"]) {
    await page.locator(selector).evaluate(el => el.scrollIntoView({ behavior: "instant", block: "center" }));
    await expect.poll(() => page.locator(".experience-canvas").evaluate(el =>
      getComputedStyle(el).visibility)).toBe("hidden");
    await expect(page.locator(".experience-canvas-host")).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    await expect(page.locator(selector)).toBeInViewport();
  }
});

test("Journey progress follows scroll and contact links to GitHub", async ({ page }) => {
  await page.goto("/");
  const journey = page.locator("#journey");
  const progress = page.locator(".journey-progress");
  await expect(page.getByRole("heading", { name: "The journey" })).toBeVisible();
  const journeyBounds = await journey.evaluate((section) => {
    const rect = section.getBoundingClientRect();
    return { top: rect.top + window.scrollY, height: rect.height };
  });
  await page.evaluate(({ top, height }) => window.scrollTo(0, top + height * 0.55), journeyBounds);
  await expect
    .poll(() => progress.evaluate((element) => {
      const matrix = new DOMMatrixReadOnly(getComputedStyle(element).transform);
      return innerWidth <= 699 ? matrix.d : matrix.a;
    }))
    .toBeGreaterThan(0.2);
  await expect(page.getByRole("link", { name: /Connect on GitHub/i })).toBeAttached();
  await expect(page.locator("#contact").getByRole("link", { name: /Connect on GitHub/i })).toHaveAttribute("href", "https://github.com/sakithw");
  await expect(journey.getByRole("article")).toHaveCount(3);
});
