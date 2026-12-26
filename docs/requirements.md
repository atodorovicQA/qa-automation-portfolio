# Requirements

A short requirements specification for the systems under test. SauceDemo and Restful Booker are public demo applications without official specifications, so these requirements describe their observed, intended behavior. The web shop database requirements belong to the [database tests](../database-tests), and client certificate authentication is tested on the public test site client.badssl.com.

Every requirement is linked to its test cases in the [traceability matrix](traceability-matrix.md).

## SauceDemo web shop

### Authentication

| ID | Requirement | Priority |
|---|---|---|
| REQ-01 | A registered user can log in with a valid username and password and is taken to the product list. | High |
| REQ-02 | A locked out user cannot log in and sees a message saying the account is locked. | High |
| REQ-03 | Invalid credentials are rejected with a message that the username and password do not match. | High |
| REQ-04 | A logged in user can log out from the side menu and is returned to the login page. | High |
| REQ-05 | Pages of the shop cannot be opened without being logged in; the user is sent to the login page with an explanation. | High |

### Products

| ID | Requirement | Priority |
|---|---|---|
| REQ-06 | The product list shows all 6 products, each with a name, description, price and image. | High |
| REQ-07 | Products can be sorted by name (A to Z, Z to A) and by price (low to high, high to low). | Medium |
| REQ-08 | The product details page shows the same name, description, price and image as the product list, and can be opened from the name or the image. | Medium |

### Cart

| ID | Requirement | Priority |
|---|---|---|
| REQ-09 | A user can add products to the cart; the cart icon shows the number of products. | High |
| REQ-10 | A user can remove a product from the cart. | Medium |
| REQ-11 | The cart content is kept after the user logs out and logs in again in the same browser. | Low |

### Checkout

| ID | Requirement | Priority |
|---|---|---|
| REQ-12 | Checkout requires first name, last name and postal code; a missing field shows an error and the user stays on the form. | High |
| REQ-13 | The order overview shows the item total, tax and total, where the total equals the item total plus tax. | High |
| REQ-14 | A user can complete an order and sees a confirmation message. | High |

### Non-functional

| ID | Requirement | Priority |
|---|---|---|
| REQ-15 | The shop works in Chromium, Firefox and WebKit (Safari engine) on desktop, and the main flows work on mobile viewports. | High |
| REQ-16 | Pages have no critical or serious WCAG 2.1 AA accessibility violations. | Medium |
| REQ-17 | The layout of the login page, the product list and the product card does not change unexpectedly. | Low |
| REQ-18 | The shop stays usable when product images fail to load. | Low |

## Restful Booker API

| ID | Requirement | Priority |
|---|---|---|
| REQ-API-01 | The API exposes a health check endpoint. | Medium |
| REQ-API-02 | A client can get an authentication token with valid credentials. | High |
| REQ-API-03 | A client can create, read, update and delete a booking. | High |
| REQ-API-04 | Changing or deleting a booking requires a valid token; requests without one are rejected. | High |
| REQ-API-05 | A booking response contains all required fields with the correct data types. | Medium |

## Client certificate authentication (client.badssl.com)

| ID | Requirement | Priority |
|---|---|---|
| REQ-SEC-01 | A site protected with client certificate authentication opens only for a browser that presents a valid certificate for that site; without one, access is refused. | High |

## Web shop database

| ID | Requirement | Priority |
|---|---|---|
| REQ-DATA-01 | Stored data follows the integrity and quality rules: unique and valid emails, no orphan rows, correct order totals, positive amounts, allowed statuses and logical dates. | High |
| REQ-DATA-02 | A migration to the new format transfers every order completely and accurately, with no missing, changed or extra rows. | High |
| REQ-DATA-03 | Looking up a customer's orders stays fast on a large data volume (hundreds of thousands of orders). | Medium |
