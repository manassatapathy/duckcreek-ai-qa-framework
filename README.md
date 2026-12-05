# 🛡️ Duck Creek - AI QA Automation Framework

> **End-to-End Automation Framework built with Playwright + TypeScript**
> For Duck Creek PolicyCenter (New Business / Policy Issuance)

[Playwright](https://img.shields.io/badge/Playwright-1.44-green)
[TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
[Status](https://img.shields.io/badge/Tests-Passing-brightgreen)

---

## 📋 Table of Contents

1. [Project Overview](#-project-overview)
2. [Business Flow Covered](#-business-flow-covered)
3. [Tech Stack](#-tech-stack)
4. [Framework Architecture](#-framework-architecture)
5. [Folder Structure](#-folder-structure)
6. [Setup - A to Z](#-setup---a-to-z)
7. [How To Run Tests](#-how-to-run-tests)
8. [Test Cases Covered](#-test-cases-covered)
9. [API Testing](#-api-testing)
10. [Reporting, Screenshot & Video](#-reporting-screenshot--video)
11. [CI/CD - GitHub Actions](#-cicd---github-actions)
12. [AI-Assisted Testing Approach](#-ai-assisted-testing-approach)
13. [Future Enhancements](#-future-enhancements)
14. [Author](#-author)

---

## 🎯 Project Overview

This project automates the real Insurance workflow of **Duck Creek PolicyCenter**.

**Problem:** A manual tester had to create 50+ Policies in every release to verify - Is the Premium correct? Are Validations correct? It used to take 2-3 days.

**Solution:** I built a Framework with Playwright that:

- Automates everything from Login -> Policy Create -> Premium Calculate -> Validation -> Issue -> Logout
- Checks whether an error appears on invalid data or not
- Verifies through API whether the Policy was created in the backend or not

**Result:** 2 days of work in 2 minutes, with Screenshot + Video Proof.

---

## 🔄 Business Flow Covered

START
|
v
[1] LOGIN PAGE -> Username: admin / Password: admin123
| (On Invalid -> "Invalid Credentials" Error)
v
[2] DASHBOARD / NEW BUSINESS PAGE
|
v
[3] ENTER POLICY DETAILSPolicy No: POL-1001 (Auto)Named Insured: Ramesh KumarCoverage: 100000 / 200000Effective Date: 2026-12-10Email: ramesh@test.comv
[4] CALCULATE PREMIUM100000 Coverage = $1000 Premium200000 Coverage = $1150 Premium (15% Increase Rule)v
[5] VALIDATION CHECKSIs Insured Empty? -> ErrorIs Email Invalid? -> ErrorIs Date In Past? -> ErrorIs Everything Valid? -> Issuev
[6] ISSUE POLICY -> "Policy Issued Successfully: POL-1001"
|
v
[7] LOGOUT -> Back To Login Page
|
v
ENDjavascript

---

## 🛠️ Tech Stack

| Tool                     | Why It Is Used?                                           |
| ------------------------ | --------------------------------------------------------- |
| **Playwright**           | Fast, Auto-Wait, Cross-Browser, Both API + UI in one tool |
| **TypeScript**           | Type Safety, Looks Professional in Interviews             |
| **Node.js**              | Required to run Playwright                                |
| **Allure + HTML Report** | Beautiful Report with Screenshot                          |
| **GitHub Actions**       | Auto Test Run on Every Push (CI/CD)                       |
| **JSON Placeholder API** | Dummy API for API Testing Demo                            |

---

## 🏗️ Framework Architecture

I have used **Page Object Model (POM) + Utility Pattern**.

**Why?**

- If tomorrow the UI ID changes (ex: `#username` -> `#user`), you only need to change it in 1 file `LoginPage.ts`, not in 10 test files.
- Test Code stays clean, Business Logic stays separate.
  Test File (WHAT to test) -> Page File (WHERE to click)
  -> Utils File (HOW to login)
  -> Data File (WITH WHICH data to test)javascript
  **Example:**

```typescript
// Only these 2 lines in the test file - Clean
await CommonUtils.login(page);
await expect(page.locator('#msg')).toContainText('Policy Issued Successfully');📁 Folder Structurejavascriptduckcreek-ai-qa-framework/
├── .github/workflows/playwright.yml  # CI/CD - Tests will run on every push
├── mock-app/
│   └── index.html                     # Duck Creek Dummy App (Login + Policy)
├── tests/
│   ├── pages/
│   │   ├── LoginPage.ts               # Locators for Login Page
│   │   └── PolicyPage.ts              # Locators for Policy Page
│   ├── utils/
│   │   └── common.utils.ts            # Login, Logout, Screenshot, API Helper
│   ├── data/
│   │   └── testData.json              # All Test Data - In One Place
│   ├── auth.spec.ts                   # Login / Logout Tests (3 Tests)
│   ├── policy-validation.spec.ts      # Policy Validation Tests (6 Tests)
│   └── api.spec.ts                    # API Tests (3 Tests)
├── playwright.config.ts               # Config - Retry, Video, Screenshot
├── package.json                       # Commands
├── .gitignore
└── README.md

⚙️ Setup - A to Z
Step 1: Clone The Projectbashgit clone https://github.com/YOUR-USERNAME/duckcreek-ai-qa-framework.git
cd duckcreek-ai-qa-frameworkStep 2: Check Node.jsbashnode --version
# Should be v18 or above. If not, download from nodejs.orgStep 3: Install Dependenciesbashnpm installStep 4: Install Browsers (For Playwright)bashnpx playwright install
# If you want only Chrome:
npx playwright install chromiumStep 5: Start Mock App (Terminal 1)bashnpm run serve
# Or
npx serve mock-app -l 3000
# Open in browser: http://localhost:3000
# Demo Login: admin / admin123▶️ How To Run Tests
All Tests - Headless Mode (Fast)bashnpm run test
# Or
npx playwright testAll Tests - With Browser Visible (Headed)bashnpm run test:headed
# Or
npx playwright test --headedRun Only One Filebashnpx playwright test tests/auth.spec.ts
npx playwright test tests/policy-validation.spec.ts
npx playwright test tests/api.spec.tsRun Only One Testbashnpx playwright test -g "Login with valid credentials"UI Mode (Best For Debugging)bashnpm run test:ui
# Or
npx playwright test --uiView Reportbashnpm run report
# Or
npx playwright show-report
# It will open in browser: http://localhost:9323✅ Test Cases Covered
1. Auth Tests - auth.spec.ts (3 Tests)TC IDTest CaseExpected ResultAUTH_01Valid Login - admin / admin123Dashboard will be visible, Welcome adminAUTH_02Invalid Login - admin / wrong123Error: Invalid CredentialsAUTH_03LogoutWill go back to Login Page2. Policy Validation Tests - policy-validation.spec.ts (6 Tests)TC IDTest CaseExpected ResultTC_001Select Coverage 200000 -> CalculatePremium should be $1150 (15% Increase)TC_002Keep Named Insured empty and click IssueError: Named Insured is requiredTC_003Enter Invalid Email - wrongemail and click IssueError: Invalid Email FormatTC_004Enter Past Date - 2020-01-01 and click IssueError: Effective Date cannot be in pastTC_005Issue Policy with Valid DataSuccess: Policy Issued SuccessfullyTC_006Click Reset ButtonAll fields will be cleared3. API Tests - api.spec.ts (3 Tests)TC IDTest CaseExpected ResultAPI_01GET Policy - /posts/1Status 200, ID = 1API_02POST Create PolicyStatus 201, Policy CreatedAPI_03Check Token After UI Logindummy-jwt-token-123 should exist in localStorageTotal: 12 Tests

🔌 API Testing
For API Testing, I used Playwright's APIRequestContext. It hits the Backend directly without opening the UI to verify.
File: tests/utils/common.utils.tstypescriptexport class ApiHelper {
  static async getPolicy(request, policyId) {
    return await request.get(`https://jsonplaceholder.typicode.com/posts/${policyId}`);
  }
  static async createPolicy(request, data) {
    return await request.post(`https://jsonplaceholder.typicode.com/posts`, { data });
  }
}In A Real Project: Instead of jsonplaceholder, your Duck Creek API URL will come here, like:
https://duckcreek-api.company.com/api/v1/policy/POL-1001

📸 Reporting, Screenshot & Video
This is the strongest point of this framework. Show this in interviews.FeatureWhen Will You Get It?Where Will You Get It?Screenshot on PASSOn every test passtest-results/screenshots/PASS/Screenshot on FAILOn every test failtest-results/screenshots/FAIL/Video on FAILOn test failuretest-results/Trace on FAILOn test failuretest-results/ - Open in Playwright Trace ViewerRetryAuto retry 1 time on failureSet in playwright.config.tsHTML ReportAfter every runplaywright-report/index.htmlConfig: playwright.config.tstypescriptretries: 1,
use: {
  trace: 'retain-on-failure',
  video: 'retain-on-failure',
  screenshot: 'only-on-failure',
}Pass Screenshot Code: Present in tests/utils/common.utils.tstypescripttest.afterEach(async ({ page }, testInfo) => {
  const status = testInfo.status === 'passed' ? 'PASS' : 'FAIL';
  await CommonUtils.takeScreenshot(page, testInfo.title, status);
});

🔁 CI/CD - GitHub Actions
Every time you push code to GitHub, tests will run automatically. No need to run manually.
File: .github/workflows/playwright.yml

yaml
name: Playwright Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 18 }
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm run serve &
      - run: npx playwright test
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: playwright-report
          path: playwright-report/Result: You will see a Green Tick ✅ in the Actions tab on GitHub.

🤖 AI-Assisted Testing Approach
How AI was used in this project (Interviewers will ask this):
Test Case Generation: Gave the Requirement (Premium 15% Rule) to AI and extracted Edge Cases - Empty, Invalid Email, Past Date.Code Review: Got the Page Object reviewed by AI - Removed duplicate code.Debugging: On failure, gave Trace + Screenshot to AI to find the Root Cause.Data Generation: Generated Dummy Insurance Data with AI.Important: AI wrote the code, but I decided the Logic and Validations. I did not blindly trust AI.

🚀 Future Enhancements
Cross-Browser Testing - Firefox, SafariVisual Regression Testing - Screenshot comparisonPerformance Testing - How much time to Issue a Policy?Database Validation - Did the Policy go into DB or not?Data-Driven Testing from Excel / CSV

👤 Author
[Manas Ranjan Satapathy]
QA Automation Engineer | Playwright | TypeScript | Duck CreekGitHub: https://github.com/manassatapathy/LinkedIn: https://www.linkedin.com/in/mrs124/
If you found this project useful, don't forget to give a ⭐ Star!
```
