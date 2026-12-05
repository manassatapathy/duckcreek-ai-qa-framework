import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 30 * 1000,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1, // Fail hone pe 1 baar retry
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ["list"],
    ["html", { open: "never" }], // Report banega
    ["allure-playwright"],
  ],
  use: {
    baseURL: "http://localhost:3000",
    trace: "retain-on-failure", // Fail pe trace
    video: "retain-on-failure", // Fail pe video
    screenshot: "only-on-failure", // Fail pe auto screenshot
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
