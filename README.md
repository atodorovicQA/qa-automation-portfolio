# QA Automation Portfolio

[![Tests](https://github.com/atodorovicQA/qa-automation-portfolio/actions/workflows/tests.yml/badge.svg)](https://github.com/atodorovicQA/qa-automation-portfolio/actions/workflows/tests.yml)

Hi, I'm **Aleksandar Todorovic**, a QA Engineer with 6+ years of experience in manual and automated testing for pharmaceutical, medical device and technology projects.

This repository shows how I approach testing: the **same test scenarios automated in Selenium, Cypress and Playwright**, API tests, and the manual QA documentation behind them (test plan, test cases, bug reports). It mirrors work I have done professionally, where I migrated Selenium tests to Cypress and later to Playwright.

📊 **[Live Playwright test report](https://atodorovicqa.github.io/qa-automation-portfolio/)**, published automatically after every run

📫 [LinkedIn](https://www.linkedin.com/in/aleksandartodorovic95) · todorovicaleksandar.business@gmail.com

---

## What's inside

| Folder | Tech | What it covers |
|---|---|---|
| [`playwright/`](playwright) | Playwright, TypeScript | UI, API, visual and accessibility tests, custom fixtures, saved login session, network mocking, data-driven tests, Chromium + Firefox + WebKit + mobile |
| [`cypress/`](cypress) | Cypress, TypeScript | The same UI tests, custom commands, fixtures |
| [`selenium-java/`](selenium-java) | Selenium 4, Rest Assured, Java, TestNG, Maven | The same UI tests (Page Object Model with explicit waits) and API tests with Rest Assured, including JSON schema validation |
| [`api-tests/`](api-tests) | Postman, Newman | CRUD and negative tests for a REST API |
| [`database-tests/`](database-tests) | Python, pytest, SQL (SQLite) | Data quality, data reconciliation after a migration, and query performance on a database with hundreds of thousands of rows |
| [`docs/`](docs) | Markdown | [Requirements](docs/requirements.md), [test plan](docs/test-plan.md), [test cases](docs/test-cases.md), [traceability matrix](docs/traceability-matrix.md), [bug reports](docs/bug-reports.md), [AI-assisted testing](docs/ai-assisted-testing.md) |
| [`.github/workflows/`](.github/workflows) | GitHub Actions | All suites run on every push |
| [`azure-pipelines.yml`](azure-pipelines.yml) | Azure DevOps | The same suites in Azure Pipelines, with results in the Tests tab; runs on a self-hosted agent or a Microsoft-hosted Ubuntu agent |

**Application under test:** [SauceDemo](https://www.saucedemo.com) (demo web shop) and [Restful Booker](https://restful-booker.herokuapp.com) (demo REST API).

## Test scenarios

The UI scenarios are identical in all three frameworks, so the code can be compared side by side.

| ID | Scenario | Playwright | Cypress | Selenium |
|---|---|:---:|:---:|:---:|
| TC-01 | Login with valid credentials | ✅ | ✅ | ✅ |
| TC-02 | Locked out user sees an error | ✅ | ✅ | ✅ |
| TC-03 | Invalid credentials show an error | ✅ | ✅ | ✅ |
| TC-04 | Add products to cart | ✅ | ✅ | ✅ |
| TC-05 | Remove product from cart | ✅ | ✅ | ✅ |
| TC-06 | Sort products by price | ✅ | ✅ | ✅ |
| TC-07 | Complete an order end to end | ✅ | ✅ | ✅ |
| TC-08 | Checkout requires a first name | ✅ | ✅ | ✅ |

API: 8 scenarios covering health check, authentication, create, read, update, unauthorized update, delete and get after delete. The same API is tested three ways:

| Tool | Where | Notes |
|---|---|---|
| Postman + Newman | [`api-tests/`](api-tests) | Collection with test scripts, HTML report |
| Rest Assured + TestNG (Java) | [`selenium-java/src/test/java/com/portfolio/api/`](selenium-java/src/test/java/com/portfolio/api) | `given / when / then` style, shared request spec, JSON schema validation, ordered with `dependsOnMethods` |
| Playwright `request` | [`playwright/tests/api/`](playwright/tests/api) | Runs in its own project without a browser |

## Playwright: beyond the basics

The Playwright suite goes further than the shared scenarios and shows features used in real projects:

| Feature | Where | What it does |
|---|---|---|
| **Custom fixtures** | [`fixtures/fixtures.ts`](playwright/fixtures/fixtures.ts) | Page objects are injected into tests (`async ({ inventoryPage }) => …`) instead of being created in every test |
| **Log in once with `storageState`** | [`tests/auth.setup.ts`](playwright/tests/auth.setup.ts) | A setup project logs in once and saves the session; all UI tests start already logged in, which makes them faster |
| **API testing** | [`tests/api/booking.spec.ts`](playwright/tests/api/booking.spec.ts) | Full CRUD and authorization tests with the built-in `request` fixture, in their own project without a browser |
| **Hybrid test setup** | [`tests/checkout.spec.ts`](playwright/tests/checkout.spec.ts) (TC-11) | The cart is prepared directly in local storage instead of through the UI, then the order total is checked in the UI |
| **Network interception** | [`tests/network.spec.ts`](playwright/tests/network.spec.ts) | Blocks image requests to test resilience, mocks an API response, and modifies a real API response |
| **Tags** | All specs | `@smoke` and `@regression`; pull requests run only `@smoke`, pushes to `main` run everything |
| **Published report** | [GitHub Actions](.github/workflows/tests.yml) | The HTML report is deployed to GitHub Pages after every run on `main` |
| **Visual regression** | [`tests/visual/`](playwright/tests/visual/visual.spec.ts) | Pages are compared with approved baseline screenshots; baselines are created on Linux by a [manual workflow](.github/workflows/update-visual-baselines.yml) |
| **Accessibility** | [`tests/accessibility.spec.ts`](playwright/tests/accessibility.spec.ts) | axe-core checks pages against WCAG 2.1 AA; the full result is attached to the report |
| **Cross-browser and mobile** | [`playwright.config.ts`](playwright/playwright.config.ts) | Desktop Chromium, Firefox and WebKit (Safari engine); the `@smoke` set also runs on Pixel 7 and iPhone 14 emulation |
| **Data-driven tests** | [`checkout.spec.ts`](playwright/tests/checkout.spec.ts), [`cart.spec.ts`](playwright/tests/cart.spec.ts) | One test definition runs for every required checkout field and every sort option |
| **Sharding** | [GitHub Actions](.github/workflows/tests.yml) | The suite is split across 3 parallel machines in CI; the shard results are merged into one HTML report |
| **Docker** | [`docker-compose.yml`](playwright/docker-compose.yml) | The suite runs in the official Playwright image, so visual tests work locally on Windows with the same Linux baselines as CI |
| **Lint and type check** | [`eslint.config.mjs`](playwright/eslint.config.mjs) | ESLint with the Playwright plugin (missing `await`, tests without assertions, focused tests) and a TypeScript check run on every push |
| **AI-assisted tests** | [`docs/ai-assisted-testing.md`](docs/ai-assisted-testing.md) | TC-12, TC-13 and TC-14 were planned and generated with Playwright's AI agents (planner, generator, healer) in Claude Code, then reviewed and corrected by me; the page shows what the AI did, what I changed, and the bug it surfaced |
| **Client certificates** | [`tests/certificates/`](playwright/tests/certificates/client-certificate.spec.ts) | A site with client certificate authentication refuses the browser without a certificate and opens with a valid certificate and key passphrase (Playwright `clientCertificates`); the test explains why the legacy `.p12` file is not used |

```bash
npm run test:smoke        # only @smoke tests
npm run test:regression   # only @regression tests
npm run test:api          # only API tests
npm run test:a11y         # accessibility tests
npm run test:mobile       # mobile emulation
npm run lint              # ESLint
npm run typecheck         # TypeScript check
```

## Selenium vs Cypress vs Playwright

What I noticed while writing the same tests three times:

| | Selenium | Cypress | Playwright |
|---|---|---|---|
| Languages | Java, Python, C#, JS… | JS/TS only | JS/TS, Python, Java, C# |
| Waiting for elements | Manual (explicit waits) | Automatic | Automatic |
| Browsers | All, including Safari | Chromium, Firefox | Chromium, Firefox, WebKit |
| Multiple tabs / domains | Yes | Limited | Yes |
| Test runner and reports | External (TestNG/JUnit) | Built in, great interactive runner | Built in, HTML report and Trace Viewer |
| Parallel runs | Selenium Grid | Mostly via paid Cypress Cloud | Built in, free |
| Amount of code for the same test | Most | Least | Little |

**My takeaway:** Selenium is the most flexible and still common in enterprise projects, but needs the most setup and manual waits. Cypress has the best debugging experience, but is limited to JavaScript and one browser tab. Playwright combines automatic waiting, cross-browser support, parallel runs and API testing out of the box, which is why it is my first choice for new projects.

## How to run

**Requirements:** Node.js 20+, Java 17+, Maven 3.8+, Python 3.10+, Google Chrome.

```bash
# Playwright
cd playwright
npm install
npx playwright install
npx playwright test          # npx playwright show-report to open the HTML report

# Cypress
cd cypress
npm install
npx cypress run              # npx cypress open for the interactive runner

# Selenium
cd selenium-java
mvn test                     # UI + API; -Dheadless=true runs without a browser window

# API
cd api-tests
npm install
npm test                     # HTML report in api-tests/newman/report.html

# Database
cd database-tests
pip install -r requirements.txt
python -m pytest
```

## Continuous integration

Every push to `main` runs all suites in parallel on GitHub Actions, and pull requests run the Playwright `@smoke` set. Playwright, Selenium and API reports are saved as build artifacts on each run, and the Playwright report is also published to [GitHub Pages](https://atodorovicqa.github.io/qa-automation-portfolio/).

## Run Playwright in Docker

[`playwright/docker-compose.yml`](playwright/docker-compose.yml) runs the Playwright suite in the official Playwright Docker image (Ubuntu with all browsers). Every machine, including Windows, then gets the same Linux environment as CI.

This matters for the visual tests: their baselines are Linux screenshots, and fonts render differently on Windows, so the visual tests are skipped in a normal local run. In Docker they run locally too, and the baselines can be refreshed without CI.

```bash
cd playwright
npm run docker:test               # all tests, including visual
npm run docker:visual             # only the visual tests
npm run docker:update-snapshots   # create or refresh the visual baselines
```

The image tag is pinned to the same version as `@playwright/test` in `package.json`, because each Playwright version expects specific browser builds. The HTML report is written to `playwright/playwright-report` on the host.

## Azure DevOps

[`azure-pipelines.yml`](azure-pipelines.yml) runs Playwright, Cypress, Selenium + Rest Assured, Postman and the database tests in Azure Pipelines. Every job publishes its JUnit results, so all tests appear in the pipeline's **Tests** tab with pass rates and failure details, and the Playwright HTML report is saved as an artifact.

By default the pipeline runs on a **self-hosted agent** in the `Default` pool (my Windows machine), because new Azure DevOps organizations need a manual approval before they can use Microsoft-hosted agents. When running the pipeline, choose **Azure Pipelines** in the "Agent pool" parameter to use a Microsoft-hosted Ubuntu agent instead. Visual tests run only on Linux, where their baselines were created.

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for what was added and fixed in each version.
