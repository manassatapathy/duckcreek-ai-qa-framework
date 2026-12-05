import { test, expect } from "@playwright/test";
import { CommonUtils } from "./utils/common.utils";

test.beforeEach(async ({ page }) => {
  await CommonUtils.login(page);
});

test("Full Flow: Account -> Policy Info -> Coverage -> Pricing -> Issue", async ({
  page,
}) => {
  // 1. Account Page
  await expect(page.locator("#accountPage")).toBeVisible();
  await page.click("#verifyAddressBtn");
  await expect(page.locator("#accountMsg")).toContainText("Address Verified");
  await page.click("#accountNextBtn");

  // 2. Policy Info Page
  await expect(page.locator("#policyInfoPage")).toBeVisible();
  await page.selectOption("#sicCode", { index: 1 });
  await page.selectOption("#nicCode", { index: 1 });
  await page.selectOption("#lob", "General Liability");
  await page.click("#policyNextBtn");

  // 3. Coverage Page - Toggle se bhi test
  await expect(page.locator("#coveragePage")).toBeVisible();
  await page.check("#covEarthquake");
  await page.check("#covFlood");
  await page.click("#coverageNextBtn");

  // 4. Pricing Page - Premium = 1000 + 200 + 150 = 1350
  await expect(page.locator("#pricingPage")).toBeVisible();
  await expect(page.locator("#premium")).toContainText("$1350");
  await expect(page.locator("#ratingLabel")).toContainText("B - Good");
  await page.click("#issueBtn");
  await expect(page.locator("#pricingMsg")).toContainText(
    "Policy Issued Successfully",
  );
});

test("Toggle se direct Pricing pe ja sakte hai", async ({ page }) => {
  await page.click("#stepCoverage"); // Toggle click
  await expect(page.locator("#coveragePage")).toBeVisible();
  await page.click("#stepAccount");
  await expect(page.locator("#accountPage")).toBeVisible();
});

test("Previous button se wapas ja sakte hai", async ({ page }) => {
  await page.click("#accountNextBtn");
  await page.click("#policyPrevBtn");
  await expect(page.locator("#accountPage")).toBeVisible();
});
