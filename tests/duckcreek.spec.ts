import { test, expect } from "@playwright/test";

test("TC_001 - Premium increases 15% when coverage doubles", async ({
  page,
}) => {
  await page.goto("/");

  await page.selectOption("#coverage", "100000");
  await page.click("#calculateBtn");
  const basePremium = Number(await page.locator("#premium").inputValue());
  expect(basePremium).toBe(1000);

  await page.selectOption("#coverage", "200000");
  await page.click("#calculateBtn");
  const increasedPremium = Number(
    await page.locator("#premium").inputValue(),
  );

  expect(increasedPremium).toBeCloseTo(basePremium * 1.15, 2);
  expect(increasedPremium).toBe(1150);
});
