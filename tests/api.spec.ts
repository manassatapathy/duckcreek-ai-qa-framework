import { test, expect } from "@playwright/test";
import { ApiHelper } from "./utils/common.utils";

test("API - GET Policy should return 200", async ({ request }) => {
  const res = await ApiHelper.getPolicy(request, "1");
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body.id).toBe(1);
});

test("API - POST Create Policy should return 201", async ({ request }) => {
  const res = await ApiHelper.createPolicy(request, {
    title: "POL-1001",
    insured: "Ramesh Kumar",
  });
  expect(res.status()).toBe(201);
  const body = await res.json();
  expect(body.insured).toBe("Ramesh Kumar");
});

test("API - Login Token should exist after UI Login", async ({ page }) => {
  await page.goto("/");
  await page.fill("#username", "admin");
  await page.fill("#password", "admin123");
  await page.click("#loginBtn");
  const token = await page.evaluate(() => localStorage.getItem("token"));
  expect(token).toBe("dummy-jwt-token-123");
});
