# QA Automation Portfolio

[![Tests](https://github.com/atodorovicQA/qa-automation-portfolio/actions/workflows/tests.yml/badge.svg)](https://github.com/atodorovicQA/qa-automation-portfolio/actions/workflows/tests.yml)

Hi, I'm **Aleksandar Todorovic**, a QA Engineer with 6+ years of experience in manual and automated testing for pharmaceutical, medical device and technology projects.

This repository shows how I approach testing: the **same test scenarios automated in Selenium, Cypress and Playwright**, API tests, and the manual QA documentation behind them (test plan, test cases, bug reports). It mirrors work I have done professionally, where I migrated Selenium tests to Cypress and later to Playwright.

📫 [LinkedIn](https://www.linkedin.com/in/aleksandartodorovic95) · todorovicaleksandar.business@gmail.com

---

## What's inside

| Folder | Tech | What it covers |
|---|---|---|
| [`playwright/`](playwright) | Playwright, TypeScript | UI tests, Page Object Model, Chrome + Firefox, HTML report |
| [`cypress/`](cypress) | Cypress, TypeScript | The same UI tests, custom commands, fixtures |
| [`selenium-java/`](selenium-java) | Selenium 4, Java, TestNG, Maven | The same UI tests, Page Object Model with explicit waits |
| [`api-tests/`](api-tests) | Postman, Newman | CRUD and negative tests for a REST API |
| [`docs/`](docs) | Markdown | [Test plan](docs/test-plan.md), [test cases](docs/test-cases.md), [bug reports](docs/bug-reports.md) |
| [`.github/workflows/`](.github/workflows) | GitHub Actions | All four suites run on every push |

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

API: 8 requests covering health check, authentication, create, read, update, unauthorized update, delete and get after delete.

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

**Requirements:** Node.js 20+, Java 17+, Maven 3.8+, Google Chrome.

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
mvn test                     # mvn test -Dheadless=true to run without a browser window

# API
cd api-tests
npm install
npm test                     # HTML report in api-tests/newman/report.html
```

## Continuous integration

Every push to `main` runs all four suites in parallel on GitHub Actions. Playwright, Selenium and API reports are saved as build artifacts on each run.
