import { defineConfig, devices } from "@playwright/test";
import { existsSync } from "node:fs";

const installedChrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const browserPath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? (existsSync(installedChrome) ? installedChrome : undefined);
const defaultBaseURL = "http://127.0.0.1:3000";
const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? defaultBaseURL;
const chromiumLaunchOptions = browserPath ? { launchOptions: { executablePath: browserPath } } : {};

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  reporter: "list",
  use: {
    baseURL,
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "desktop-chromium",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 900 },
        ...chromiumLaunchOptions,
      },
    },
    { name: "mobile-chromium", use: { ...devices["iPhone 13"], browserName: "chromium", ...chromiumLaunchOptions } },
    { name: "desktop-firefox", use: { browserName: "firefox", viewport: { width: 1440, height: 900 } } },
    {
      name: "desktop-webkit",
      // Playwright's WebKit on Windows renders in software, at about 4 frames a second at the default 2x scale.
      use: { ...devices["Desktop Safari"], viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
    },
  ],
  ...(baseURL === defaultBaseURL
    ? {
        webServer: {
          command: "npm run dev",
          url: defaultBaseURL,
          reuseExistingServer: !process.env.CI,
          timeout: 120_000,
        },
      }
    : {}),
});
