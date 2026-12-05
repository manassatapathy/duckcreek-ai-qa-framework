# Duck Creek AI QA Framework 🦆

### 4-Agent AI QA Framework for Duck Creek Policy - Built with GitHub Copilot + Playwright + TypeScript

> No Duck Creek App Needed. This framework uses a Mock Duck Creek Policy App to demonstrate End-to-End AI-driven Testing - From User Story to Verified Report.

---

### 🚀 What This Project Does

This framework automates the complete QA lifecycle for Duck Creek Policy using 4 specialized AI Agents:

| Agent | Role | What It Does |
| :--- | :--- | :--- |
| **1. Log Analyser** | Business Analyst | Reads ADO Story, extracts Coverage, Premium Rule & Validations |
| **2. Testcase Creator** | SDET | Creates Excel Testcases + Playwright TypeScript Tests |
| **3. Test Executor** | Executor | Runs `npx playwright test` on Mock App |
| **4. Verifier & Reporter** | Independent Verifier | Verifies results vs Acceptance Criteria & Generates HTML Report |

### 🛠️ Tech Stack
Playwright, TypeScript, GitHub Copilot Agents, Node.js, HTML/CSS, ADO Test Plan Format

### 📁 Project Structure
mock-app/ -> Dummy Duck Creek Policy App
tests/ -> Playwright Tests
.github/agents/ -> 4 AI Agents
Testcases/ -> Generated Testcases
Reports/ -> HTML Reports

### ▶️ How To Run (2 Minutes)
```bash
git clone https://github.com/YOUR-USERNAME/duckcreek-ai-qa-framework.git
npm install
npx playwright install chromium
npx serve mock-app
npx playwright test --headed
