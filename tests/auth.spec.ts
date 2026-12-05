import { test, expect } from "@playwright/test";
import { CommonUtils } from "./utils/common.utils";
import testData from "./data/testData.json";

test.afterEach(async ({ page }, testInfo) => {
  // Pass pe bhi screenshot, Fail pe bhi
  const status = testInfo.status === "passed" ? "PASS" : "FAIL";
  await CommonUtils.takeScreenshot(
    page,
    testInfo.title.replace(/ /g, "_"),
    status,
  );
});

test("Login with valid credentials", async ({ page }) => {
  await CommonUtils.login(
    page,
    testData.validUser.username,
    testData.validUser.password,
  );
  await expect(page.locator("#userName")).toContainText("admin");
});

test("Login with invalid credentials should show error", async ({ page }) => {
  await page.goto("/");
  await page.fill("#username", testData.invalidUser.username);
  await page.fill("#password", testData.invalidUser.password);
  await page.click("#loginBtn");
  await expect(page.locator("#loginMsg")).toContainText("Invalid Credentials");
});

test("Logout should go to Login page", async ({ page }) => {
  await CommonUtils.login(page);
  await CommonUtils.logout(page);
});
