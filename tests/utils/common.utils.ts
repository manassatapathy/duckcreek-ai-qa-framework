import { Page, expect, APIRequestContext, test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { PolicyPage } from "../pages/PolicyPage";
import * as fs from "fs";

export class CommonUtils {
  // Auto Screenshot Helper - Pass aur Fail dono pe
  static async takeScreenshot(page: Page, testName: string, status: string) {
    const dir = `test-results/screenshots/${status}`;
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    await page.screenshot({
      path: `${dir}/${testName}-${Date.now()}.png`,
      fullPage: true,
    });
  }

  static async login(page: Page, user = "admin", pass = "admin123") {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(user, pass);
    await expect(page.locator("#accountPage")).toBeVisible();
  }

  static async logout(page: Page) {
    await page.click("#logoutBtnTop"); // Header wala
    await expect(page.locator("#loginPage")).toBeVisible();
  }

  static calculateExpectedPremium(coverage: number): number {
    return coverage === 200000 ? 1150 : 1000;
  }

  static isValidEmail(email: string): boolean {
    return email.includes("@") && email.includes(".");
  }
}

export class ApiHelper {
  static async getPolicy(request: APIRequestContext, policyId: string) {
    return await request.get(
      `https://jsonplaceholder.typicode.com/posts/${policyId}`,
    );
  }
  static async createPolicy(request: APIRequestContext, data: any) {
    return await request.post(`https://jsonplaceholder.typicode.com/posts`, {
      data,
    });
  }
}
