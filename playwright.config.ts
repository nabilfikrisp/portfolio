import { defineConfig, devices } from "@playwright/test";

const baseURL = "http://127.0.0.1:4190";

export default defineConfig({
  testDir: "./tests/e2e",
  forbidOnly: true,
  fullyParallel: true,
  workers: process.env.CI ? 1 : 2,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL,
    colorScheme: "light",
    reducedMotion: "reduce",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop-chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile-chromium", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `pnpm exec serve out --no-clipboard --listen tcp://${new URL(baseURL).host}`,
    url: `${baseURL}/sitemap.xml`,
    // A dev server or a preview from another branch could mask an export bug.
    reuseExistingServer: false,
  },
});
