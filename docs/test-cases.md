# Test Cases – SauceDemo

Test cases marked **Yes** are automated in all three frameworks (Playwright, Cypress, Selenium) with the same ID. **Yes (Playwright)** marks tests that show Playwright-specific features. **Yes (Playwright, AI-assisted)** marks tests planned and generated with Playwright's AI agents and reviewed by me, see [AI-assisted testing](ai-assisted-testing.md).

| ID | Title | Preconditions | Steps | Expected result | Priority | Automated |
|---|---|---|---|---|---|---|
| TC-01 | Login with valid credentials | Login page is open | 1. Enter `standard_user` 2. Enter `secret_sauce` 3. Click Login | Products page opens, title is "Products" | High | Yes |
| TC-02 | Login with locked out user | Login page is open | 1. Enter `locked_out_user` 2. Enter `secret_sauce` 3. Click Login | Error "Sorry, this user has been locked out." is shown, user stays on the login page | High | Yes |
| TC-03 | Login with invalid credentials | Login page is open | 1. Enter a wrong username 2. Enter a wrong password 3. Click Login | Error "Username and password do not match any user in this service" is shown | High | Yes |
| TC-04 | Add products to cart | Logged in as `standard_user` | 1. Click "Add to cart" on Backpack 2. Click "Add to cart" on Bike Light 3. Open the cart | Cart badge shows 2, both products are listed in the cart | High | Yes |
| TC-05 | Remove product from product list | Logged in, Backpack is in the cart | 1. Click "Remove" on Backpack | Cart badge disappears | Medium | Yes |
| TC-06 | Sort products by price, low to high | Logged in | 1. Select "Price (low to high)" in the sort dropdown | Products are listed from the lowest to the highest price | Medium | Yes |
| TC-07 | Complete an order end to end | Logged in, one product in the cart | 1. Open cart 2. Click Checkout 3. Enter first name, last name, postal code 4. Click Continue 5. Click Finish | Overview page shows the product; after Finish "Thank you for your order!" is shown | High | Yes |
| TC-08 | Checkout without first name | Logged in, on checkout step one | 1. Leave first name empty 2. Enter last name and postal code 3. Click Continue | Error "First Name is required" is shown, user stays on step one | High | Yes |
| TC-09 | Checkout without last name | Logged in, on checkout step one | 1. Enter first name 2. Leave last name empty 3. Enter postal code 4. Click Continue | Error "Last Name is required" is shown | Medium | Yes (Playwright) |
| TC-10 | Checkout without postal code | Logged in, on checkout step one | 1. Enter first and last name 2. Leave postal code empty 3. Click Continue | Error "Postal Code is required" is shown | Medium | Yes (Playwright) |
| TC-11 | Order total is calculated correctly | Logged in, two products in the cart | 1. Go to the checkout overview | Item total equals the sum of product prices; total equals item total plus tax | High | Yes (Playwright) |
| TC-12 | Cart content is kept after logout and login | Logged in, one product in the cart | 1. Open the menu 2. Click Logout 3. Log in again | The product is still in the cart | Low | Yes (Playwright, AI-assisted) |
| TC-13 | Logout | Logged in | 1. Open the menu 2. Click Logout | Login page opens; opening /inventory.html directly shows an error and requires login | High | Yes (Playwright, AI-assisted) |
| TC-14 | Product details page | Logged in | 1. Click a product name | Product details page shows the same name, description, price and image as the list | Medium | Yes (Playwright, AI-assisted) |
| TC-15 | Sort products by name, Z to A | Logged in | 1. Select "Name (Z to A)" | Products are listed in reverse alphabetical order | Low | Yes (Playwright) |
| TC-16 | Shop works when product images fail to load | Logged in, image requests blocked | 1. Open the product list 2. Add a product to the cart | All 6 products are listed, cart badge shows 1 | Low | Yes (Playwright) |
| TC-17 | Page shows data from a mocked API response | API response replaced by a mock | 1. Open the Playwright API mocking demo page | The mocked item is shown | Low | Yes (Playwright) |
| TC-18 | Page shows a modified real API response | Real response changed before it reaches the page | 1. Open the Playwright API mocking demo page | The real list plus the injected item is shown | Low | Yes (Playwright) |
| TC-19 | Sort products by price, high to low | Logged in | 1. Select "Price (high to low)" | Products are listed from the highest to the lowest price | Low | Yes (Playwright) |
| TC-20 | Sort products by name, A to Z | Logged in | 1. Select "Name (A to Z)" | Products are listed in alphabetical order | Low | Yes (Playwright) |

## API test cases – Restful Booker

All API test cases are automated in Postman/Newman and in Java with Rest Assured (API-04 also validates the JSON schema). API-02 to API-08 are also automated with Playwright's `request` fixture.

| ID | Title | Expected result |
|---|---|---|
| API-01 | Health check | Status 201 |
| API-02 | Create auth token with valid credentials | Status 200, token is returned |
| API-03 | Create booking | Status 200, booking id is returned, data matches the request |
| API-04 | Get booking by id | Status 200, returned data matches the created booking |
| API-05 | Update booking with token | Status 200, changed fields are updated |
| API-06 | Update booking without token | Status 403 Forbidden |
| API-07 | Delete booking with token | Status 201 |
| API-08 | Get deleted booking | Status 404 |

## Accessibility test cases (Playwright + axe)

| ID | Page | Expected result |
|---|---|---|
| A11Y-01 | Login | No critical or serious WCAG 2.1 AA violations |
| A11Y-02 | Product list | No critical or serious WCAG 2.1 AA violations |
| A11Y-03 | Checkout form | No critical or serious WCAG 2.1 AA violations |

## Visual test cases (Playwright)

| ID | What | Expected result |
|---|---|---|
| VIS-01 | Login page, full page | Matches the approved baseline (max 1% difference) |
| VIS-02 | Product list, full page | Matches the approved baseline (max 1% difference) |
| VIS-03 | One product card | Matches the approved baseline (max 1% difference) |

## Client certificate test cases (Playwright)

Run against https://client.badssl.com with the public test certificate from badssl.com: the certificate and a private key protected with a passphrase. badssl.com's `.p12` (PFX) file uses a legacy encryption algorithm that OpenSSL 3 rejects, so the PEM version of the same certificate is used.

| ID | What | Expected result |
|---|---|---|
| CERT-01 | Open the site without a client certificate | Status 400, "No required SSL certificate was sent" |
| CERT-02 | Open the site with the valid certificate and the key passphrase | Status 200, the site opens |
| CERT-03 | Open the site with a certificate configured for another origin | Status 400, the certificate is not sent to the wrong site |

## Database test cases (Python + SQL)

Run on a database with 20,000 customers and 200,000 orders. Each DB rule also has a negative test that injects one known defect and checks that the rule finds it. See [database-tests](../database-tests).

| ID | Area | Expected result |
|---|---|---|
| DB-00 | Volume | The database contains the configured number of customers, orders and items |
| DB-01 | Data quality | Customer emails are unique (case insensitive) |
| DB-02 | Data quality | Customer emails have a valid format |
| DB-03 | Integrity | Every order belongs to an existing customer |
| DB-04 | Integrity | Every order item belongs to an existing order |
| DB-05 | Integrity | Every order has at least one item |
| DB-06 | Data quality | Order total equals the sum of its items |
| DB-07 | Data quality | Quantities and prices are positive |
| DB-08 | Data quality | Order status is one of the allowed values |
| DB-09 | Data quality | No order is placed before its customer was created |
| REC-01 | Reconciliation | Source and target have the same number of orders |
| REC-02 | Reconciliation | Source and target money totals are equal |
| REC-03 | Reconciliation | Money totals per order status are equal |
| REC-04 | Reconciliation | Every source row arrived in the target unchanged |
| REC-05 | Reconciliation | The target has no extra or changed rows |
| REC-06 – REC-09 | Reconciliation | A dropped row, a changed amount, a changed name and an extra row are each detected |
| PERF-01 | Performance | Without an index, the customer order query scans the whole table |
| PERF-02 | Performance | With an index, the query uses the index |
| PERF-03 | Performance | The index makes the query at least 10x faster |
