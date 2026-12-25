# Test Plan – SauceDemo Web Shop

## 1. Purpose
This plan describes how the core shopping flows of the SauceDemo demo web shop (https://www.saucedemo.com) are tested, both manually and with automated UI tests. A separate section covers API testing of the Restful Booker demo API.

## 2. Scope

**In scope**
- Login (valid, locked out and invalid users)
- Product list: adding and removing products, sorting
- Cart content
- Checkout: customer information, order overview, order completion
- Form validation on checkout
- Restful Booker API: authentication and booking CRUD operations

**Out of scope**
- Performance and load testing
- Security and penetration testing
- Payment processing (SauceDemo has no real payment)
- Mobile browsers

## 3. Test approach

| Level | What | How |
|---|---|---|
| Manual functional testing | All flows in scope, exploratory testing with the special demo users | Test cases in [test-cases.md](test-cases.md) |
| Automated UI regression | Critical paths (TC-01 to TC-08) | The same scenarios in Playwright, Cypress and Selenium |
| API testing | Booking CRUD and authorization | Postman collection run with Newman |
| Continuous integration | All automated tests | GitHub Actions on every push and pull request |

## 4. Test environment
- Application: https://www.saucedemo.com (public demo)
- API: https://restful-booker.herokuapp.com (public demo)
- Browsers: Chrome (all frameworks), Firefox (Playwright)
- CI: GitHub Actions, Ubuntu runners

## 5. Test data
SauceDemo publishes demo users on its login page. These are used:
- `standard_user`: happy path
- `locked_out_user`: blocked login
- `problem_user`: exploratory testing; this user has deliberately broken behavior (see [bug-reports.md](bug-reports.md))

## 6. Entry and exit criteria

**Entry:** the application is reachable, the test environment and test data are available.

**Exit:**
- all planned test cases are executed
- all automated tests pass in CI
- every defect found is reported with steps to reproduce, expected and actual result and severity

## 7. Defect management
Each defect is logged with: ID, title, environment, steps to reproduce, expected result, actual result, severity, priority and evidence (screenshot). Severity levels: Critical, Major, Minor, Trivial.

## 8. Risks
| Risk | Mitigation |
|---|---|
| The public demo sites can change or be unavailable | Tests use stable `data-test` attributes; CI retries a failed test once |
| Shared public API data can be changed by other users | Each API run creates its own booking and deletes it at the end |
