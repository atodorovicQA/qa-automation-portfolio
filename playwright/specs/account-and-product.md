# SauceDemo - Account and Product Test Plan

## Application Overview

Test cases for SauceDemo (https://www.saucedemo.com) account and product behaviour. Seed: `tests/seed.spec.ts` (starts logged in as standard_user on /inventory.html). Credentials: standard_user / secret_sauce. Expected results are based on behaviour observed on 2026-12-26.

## Test Scenarios

### 1. Account

**Seed:** `tests/seed.spec.ts`

#### 1.1. TC-12: cart content is kept after logout and login again

**File:** `tests/account.spec.ts`

**Preconditions:**
  - Logged in as standard_user, on https://www.saucedemo.com/inventory.html
  - The cart is empty (no [data-test="shopping-cart-badge"] is shown)

**Steps:**
  1. Click 'Add to cart' for Sauce Labs Backpack ([data-test="add-to-cart-sauce-labs-backpack"]) and Sauce Labs Bike Light ([data-test="add-to-cart-sauce-labs-bike-light"]).
    - expect: The cart badge ([data-test="shopping-cart-badge"]) shows 2
    - expect: The two buttons change to 'Remove' ([data-test="remove-sauce-labs-backpack"], [data-test="remove-sauce-labs-bike-light"])
  2. Click the cart icon ([data-test="shopping-cart-link"]).
    - expect: URL is https://www.saucedemo.com/cart.html
    - expect: Two items are listed, each with quantity 1: Sauce Labs Backpack $29.99 and Sauce Labs Bike Light $9.99
  3. Open the menu ('Open Menu') and click 'Logout' ([data-test="logout-sidebar-link"]).
    - expect: URL is https://www.saucedemo.com/ and the login form is shown
  4. In the same browser context, type standard_user into [data-test="username"] and secret_sauce into [data-test="password"], then click [data-test="login-button"].
    - expect: URL is https://www.saucedemo.com/inventory.html
    - expect: The cart badge shows 2
    - expect: Backpack and Bike Light show 'Remove'; the other products show 'Add to cart'
  5. Click the cart icon.
    - expect: The cart contains exactly Sauce Labs Backpack $29.99 and Sauce Labs Bike Light $9.99, each with quantity 1

**Notes:** The cart is stored in localStorage (`cart-contents`), which logout does not clear, so log in again through the login page in the same context, not with a fresh context or a saved `storageState`. Logout uses the side menu, so the BUG-04 workaround described in TC-13 applies here too.

#### 1.2. TC-13: logout returns to the login page, and opening /inventory.html afterwards requires login

**File:** `tests/account.spec.ts`

**Preconditions:**
  - Logged in as standard_user, on https://www.saucedemo.com/inventory.html

**Steps:**
  1. Click the 'Open Menu' button (top left).
    - expect: The sidebar shows the Logout link ([data-test="logout-sidebar-link"])
  2. Click 'Logout'.
    - expect: URL is https://www.saucedemo.com/
    - expect: The login form is shown with [data-test="username"], [data-test="password"] and [data-test="login-button"]
    - expect: No error message ([data-test="error"]) is shown
  3. Open https://www.saucedemo.com/inventory.html directly.
    - expect: URL ends up as https://www.saucedemo.com/ and the login form is shown
    - expect: [data-test="error"] shows exactly: Epic sadface: You can only access '/inventory.html' when you are logged in.
    - expect: The product list is not shown

**Notes:** Logout removes the `session-username` cookie. `SideMenu.open()` waits until the closed menu is fully hidden before clicking 'Open Menu'. This works around BUG-04 ([bug reports](../../docs/bug-reports.md)), so these tests do not detect that bug.

### 2. Product details

**Seed:** `tests/seed.spec.ts`

#### 2.1. TC-14: product details page shows the same name, description, price and image as the product list

**File:** `tests/product.spec.ts`

Data-driven: generate one test per row (6 tests), with the label in the test title so a failure shows which product broke. The label is only for the title; do not use it in assertions.

| Item ID | Label for test title |
|---|---|
| 4 | Backpack |
| 0 | Bike Light |
| 1 | Bolt T-Shirt |
| 5 | Fleece Jacket |
| 2 | Onesie |
| 3 | Red T-Shirt |

**Preconditions:**
  - Logged in as standard_user, on https://www.saucedemo.com/inventory.html

**Steps:**
  1. Find the product card ([data-test="inventory-item"]) that contains [data-test="item-<Item ID>-title-link"]. Read its name ([data-test="inventory-item-name"]), description ([data-test="inventory-item-desc"]), price ([data-test="inventory-item-price"]) and the image src and alt.
    - expect: All five values are non-empty
  2. Click the product name ([data-test="item-<Item ID>-title-link"]).
    - expect: URL is https://www.saucedemo.com/inventory-item.html?id=<Item ID>
  3. Compare the details page with the values read in step 1.
    - expect: Name, description and price are identical to the list
    - expect: Image src and alt are identical to the list
    - expect: The image is loaded (naturalWidth > 0)

**Notes:** The image `data-test` differs between the pages (list: `inventory-item-<slug>-img`, details: `item-<slug>-img`), so use a separate image locator for each page.

#### 2.2. TC-14: product details page opens by clicking the product image

**File:** `tests/product.spec.ts`

One extra test, not repeated per product. It uses item ID 0.

**Preconditions:**
  - Logged in as standard_user, on https://www.saucedemo.com/inventory.html

**Steps:**
  1. Read the name, description, price, image src and alt from the product card that contains [data-test="item-0-img-link"].
    - expect: All five values are non-empty
  2. Click the product image ([data-test="item-0-img-link"]).
    - expect: URL is https://www.saucedemo.com/inventory-item.html?id=0
    - expect: Name, description, price, image src and alt are identical to the values read in step 1
