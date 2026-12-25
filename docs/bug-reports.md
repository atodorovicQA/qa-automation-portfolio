# Bug Reports – SauceDemo

Found during exploratory testing with the demo user `problem_user`, which SauceDemo provides with deliberately broken behavior.

---

## BUG-01: All products show the same image on the product list

| Field | Value |
|---|---|
| Environment | https://www.saucedemo.com, Chrome (latest), Windows 11 |
| User | `problem_user` |
| Severity | Major |
| Priority | High |

**Steps to reproduce**
1. Open https://www.saucedemo.com
2. Log in as `problem_user` / `secret_sauce`
3. Look at the product images on the Products page

**Expected result:** each product shows its own image (backpack, bike light, t-shirt...).

**Actual result:** every product shows the same image, which has nothing to do with the products.

**Evidence:** 

![BUG-01](bug-01.png)

---

## BUG-02: Typing into the Last Name field changes the First Name field on checkout

| Field | Value |
|---|---|
| Environment | https://www.saucedemo.com, Chrome (latest), Windows 11 |
| User | `problem_user` |
| Severity | Critical |
| Priority | High |

**Steps to reproduce**
1. Log in as `problem_user` / `secret_sauce`
2. Add any product to the cart and open the cart
3. Click Checkout
4. Enter "Aleksandar" in First Name
5. Enter "Tester" in Last Name

**Expected result:** First Name shows "Aleksandar" and Last Name shows "Tester".

**Actual result:** the text typed into Last Name is written into First Name, and Last Name stays empty. The user cannot continue to the next checkout step, so no order can be placed.

**Evidence:** 

![BUG-02](bug-02.png)

---

## BUG-03: "Add to cart" does nothing for some products

| Field | Value |
|---|---|
| Environment | https://www.saucedemo.com, Chrome (latest), Windows 11 |
| User | `problem_user` |
| Severity | Major |
| Priority | High |

**Steps to reproduce**
1. Log in as `problem_user` / `secret_sauce`
2. Click "Add to cart" on each product on the Products page

**Expected result:** every clicked product is added to the cart, the button changes to "Remove" and the cart badge count goes up.

**Actual result:** for some products the click has no effect: the button does not change and the cart badge does not increase.

**Evidence:** [Video: bug-03.mp4](bug-03.mp4)
