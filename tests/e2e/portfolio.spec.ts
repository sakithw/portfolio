import { expect, test } from "@playwright/test";

test("home page exposes the portfolio sections and verified project previews", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1, name: /building things that feel alive/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Selected work" })).toBeAttached();
  await expect(page.getByRole("heading", { name: /curious.*hands-on.*always building/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /seek/i })).toHaveAttribute("href", "/projects/seek");
  await expect(page.getByText(/not an app screenshot/i).first()).toBeVisible();
});

test("command palette opens with the keyboard, filters, and navigates", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Control+k");

  const dialog = page.getByRole("dialog", { name: "Find your way around." });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("searchbox").fill("auto");
  await expect(dialog.getByRole("option")).toHaveCount(1);
  await dialog.getByRole("option").press("Enter");
  await expect(page).toHaveURL(/\/projects\/auto-downloader$/);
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

test("project pages clearly identify conceptual previews and missing source details", async ({ page }) => {
  await page.goto("/projects/seek");

  await expect(page.getByRole("heading", { level: 1, name: "Seek" })).toBeVisible();
  await expect(page.getByText(/not a screenshot of the released application/i)).toBeVisible();
  await expect(page.getByText(/technology choices, screenshots, and release links are not included/i)).toBeVisible();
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
