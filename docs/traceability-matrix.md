# Traceability Matrix

Links every [requirement](requirements.md) to its [test cases](test-cases.md), the tools that automate them, and the [defects](bug-reports.md) found for it.

**Coverage:** 27 of 27 requirements are covered by at least one automated test. 18 of 18 SauceDemo requirements are automated in Playwright, and the core flows (REQ-01 to REQ-03, REQ-07, REQ-09, REQ-10, REQ-12, REQ-14) also in Cypress and Selenium.

Legend: ✅ automated · – not covered by this tool

## SauceDemo web shop

| Requirement | Test cases | Playwright | Cypress | Selenium | Defects |
|---|---|:---:|:---:|:---:|---|
| REQ-01 Log in with valid credentials | TC-01 | ✅ | ✅ | ✅ | – |
| REQ-02 Locked out user cannot log in | TC-02 | ✅ | ✅ | ✅ | – |
| REQ-03 Invalid credentials are rejected | TC-03 | ✅ | ✅ | ✅ | – |
| REQ-04 Log out from the side menu | TC-13 | ✅ | – | – | [BUG-04](bug-reports.md) |
| REQ-05 Shop pages require login | TC-13 | ✅ | – | – | – |
| REQ-06 Product list shows all products with their data | TC-14, TC-16, VIS-02, VIS-03 | ✅ | – | – | [BUG-01](bug-reports.md) |
| REQ-07 Sort by name and price | TC-06, TC-15, TC-19, TC-20 | ✅ | ✅ (TC-06) | ✅ (TC-06) | – |
| REQ-08 Product details match the list | TC-14 | ✅ | – | – | – |
| REQ-09 Add products to the cart | TC-04 | ✅ | ✅ | ✅ | [BUG-03](bug-reports.md) |
| REQ-10 Remove a product from the cart | TC-05 | ✅ | ✅ | ✅ | – |
| REQ-11 Cart is kept after logout and login | TC-12 | ✅ | – | – | – |
| REQ-12 Checkout form validation | TC-08, TC-09, TC-10 | ✅ | ✅ (TC-08) | ✅ (TC-08) | [BUG-02](bug-reports.md) |
| REQ-13 Order total equals item total plus tax | TC-11 | ✅ | – | – | – |
| REQ-14 Complete an order | TC-07 | ✅ | ✅ | ✅ | – |
| REQ-15 Cross-browser and mobile | All UI tests in Chromium, Firefox, WebKit; `@smoke` on Pixel 7 and iPhone 14 | ✅ | – | – | [BUG-04](bug-reports.md) (WebKit) |
| REQ-16 Accessibility (WCAG 2.1 AA) | A11Y-01, A11Y-02, A11Y-03 | ✅ | – | – | – |
| REQ-17 Visual consistency | VIS-01, VIS-02, VIS-03 | ✅ | – | – | – |
| REQ-18 Usable when images fail to load | TC-16 | ✅ | – | – | – |

TC-17 and TC-18 (network mocking) run against Playwright's demo page and show a testing technique, so they are not linked to a SauceDemo requirement.

## Restful Booker API

| Requirement | Test cases | Postman / Newman | Rest Assured | Playwright | Defects |
|---|---|:---:|:---:|:---:|---|
| REQ-API-01 Health check | API-01 | ✅ | ✅ | – | – |
| REQ-API-02 Authentication token | API-02 | ✅ | ✅ | ✅ | – |
| REQ-API-03 Create, read, update, delete | API-03, API-04, API-05, API-07, API-08 | ✅ | ✅ | ✅ | – |
| REQ-API-04 Changes require a token | API-06 | ✅ | ✅ | ✅ | – |
| REQ-API-05 Response structure | API-04 (JSON schema) | – | ✅ | – | – |

## Client certificate authentication

| Requirement | Test cases | Playwright | Defects |
|---|---|:---:|---|
| REQ-SEC-01 Access only with a valid client certificate | CERT-01, CERT-02, CERT-03 | ✅ | – |

## Web shop database

| Requirement | Test cases | Python + SQL | Defects |
|---|---|:---:|---|
| REQ-DATA-01 Integrity and quality rules | DB-00 to DB-09, each with a negative test | ✅ | – |
| REQ-DATA-02 Complete and accurate migration | REC-01 to REC-09 | ✅ | – |
| REQ-DATA-03 Fast lookups on large data | PERF-01, PERF-02, PERF-03 | ✅ | – |

## Defects by requirement

| Defect | Requirement | Found by | Status |
|---|---|---|---|
| [BUG-01](bug-reports.md) All products show the same image (`problem_user`) | REQ-06 | Exploratory testing | Open |
| [BUG-02](bug-reports.md) Last name overwrites first name on checkout (`problem_user`) | REQ-12 | Exploratory testing | Open |
| [BUG-03](bug-reports.md) "Add to cart" does nothing for some products (`problem_user`) | REQ-09 | Exploratory testing | Open |
| [BUG-04](bug-reports.md) Side menu stays hidden when opened right after page load (WebKit) | REQ-04, REQ-15 | Automated cross-browser run | Open, worked around in the tests |
