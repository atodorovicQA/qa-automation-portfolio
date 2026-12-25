import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { users, products, customer, messages } from '../utils/testData';

test.describe('Checkout', () => {
  let checkout: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(users.standard.username, users.standard.password);

    const inventory = new InventoryPage(page);
    await inventory.addToCart(products.backpack);
    await inventory.openCart();
    await new CartPage(page).checkout();

    checkout = new CheckoutPage(page);
  });

  test('TC-07: user can complete an order end to end', async ({ page }) => {
    await checkout.fillCustomerInfo(customer.firstName, customer.lastName, customer.postalCode);
    await expect(page).toHaveURL(/checkout-step-two\.html/);

    await checkout.finish();
    await expect(checkout.completeHeader).toHaveText(messages.orderComplete);
  });

  test('TC-08: checkout requires a first name', async () => {
    await checkout.fillCustomerInfo('', customer.lastName, customer.postalCode);

    await expect(checkout.errorMessage).toHaveText(messages.firstNameRequired);
  });
});
