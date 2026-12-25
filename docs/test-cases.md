# Test Cases – SauceDemo

Test cases marked **Yes** are automated in all three frameworks (Playwright, Cypress, Selenium) with the same ID. **Yes (Playwright)** marks tests that show Playwright-specific features.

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
| TC-09 | Checkout without last name | Logged in, on checkout step one | 1. Enter first name 2. Leave last name empty 3. Enter postal code 4. Click Continue | Error "Last Name is required" is shown | Medium | No |
| TC-10 | Checkout without postal code | Logged in, on checkout step one | 1. Enter first and last name 2. Leave postal code empty 3. Click Continue | Error "Postal Code is required" is shown | Medium | No |
| TC-11 | Order total is calculated correctly | Logged in, two products in the cart | 1. Go to the checkout overview | Item total equals the sum of product prices; total equals item total plus tax | High | Yes (Playwright) |
| TC-12 | Cart content is kept after logout and login | Logged in, one product in the cart | 1. Open the menu 2. Click Logout 3. Log in again | The product is still in the cart | Low | No |
| TC-13 | Logout | Logged in | 1. Open the menu 2. Click Logout | Login page opens; opening /inventory.html directly shows an error and requires login | High | No |
| TC-14 | Product details page | Logged in | 1. Click a product name | Product details page shows the same name, description, price and image as the list | Medium | No |
| TC-15 | Sort products by name, Z to A | Logged in | 1. Select "Name (Z to A)" | Products are listed in reverse alphabetical order | Low | No |
| TC-16 | Shop works when product images fail to load | Logged in, image requests blocked | 1. Open the product list 2. Add a product to the cart | All 6 products are listed, cart badge shows 1 | Low | Yes (Playwright) |
| TC-17 | Page shows data from a mocked API response | API response replaced by a mock | 1. Open the Playwright API mocking demo page | The mocked item is shown | Low | Yes (Playwright) |
| TC-18 | Page shows a modified real API response | Real response changed before it reaches the page | 1. Open the Playwright API mocking demo page | The real list plus the injected item is shown | Low | Yes (Playwright) |

## API test cases – Restful Booker

All API test cases run in Postman/Newman. API-02 to API-08 are also automated with Playwright's `request` fixture.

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
