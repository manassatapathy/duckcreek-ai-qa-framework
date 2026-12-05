import { Page, Locator } from "@playwright/test";

export class PolicyPage {
  readonly page: Page;
  readonly policyPage: Locator;
  readonly insured: Locator;
  readonly coverage: Locator;
  readonly effDate: Locator;
  readonly email: Locator;
  readonly premium: Locator;
  readonly msg: Locator;
  readonly calculateBtn: Locator;
  readonly issueBtn: Locator;
  readonly logoutBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.policyPage = page.locator("#policyPage");
    this.insured = page.locator("#insured");
    this.coverage = page.locator("#coverage");
    this.effDate = page.locator("#effDate");
    this.email = page.locator("#email");
    this.premium = page.locator("#premium");
    this.msg = page.locator("#msg");
    this.calculateBtn = page.locator("#calculateBtn");
    this.issueBtn = page.locator("#issueBtn");
    this.logoutBtn = page.locator("#logoutBtn");
  }

  async calculate() {
    await this.calculateBtn.click();
  }
  async issue() {
    await this.issueBtn.click();
  }
  async logout() {
    await this.logoutBtn.click();
  }
}
