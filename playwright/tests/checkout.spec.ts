import { test, expect } from '../fixtures/fixtures';
import { products, customer, messages } from '../utils/testData';

test.describe('Checkout', () => {
  test.beforeEach(async ({ inventoryPage, cartPage }) => {
    await inventoryPage.open();
    await inventoryPage.addToCart(products.backpack);
    await inventoryPage.openCart();
    await cartPage.checkout();
  });

  test('TC-07: user can complete an order end to end', { tag: '@smoke' }, async ({ page, checkoutPage }) => {
    await checkoutPage.fillCustomerInfo(customer.firstName, customer.lastName, customer.postalCode);
    await expect(page).toHaveURL(/checkout-step-two\.html/);

    await checkoutPage.finish();
    await expect(checkoutPage.completeHeader).toHaveText(messages.orderComplete);
  });

  test('TC-08: checkout requires a first name', { tag: '@regression' }, async ({ checkoutPage }) => {
    await checkoutPage.fillCustomerInfo('', customer.lastName, customer.postalCode);

    await expect(checkoutPage.errorMessage).toHaveText(messages.firstNameRequired);
  });
});

test.describe('Checkout with prepared cart', () => {
  test('TC-11: order total equals item total plus tax', { tag: '@regression' }, async ({ page, checkoutPage }) => {
    // Hybrid setup: the cart is filled directly in local storage instead of clicking through the UI.
    // SauceDemo stores the cart as an array of product ids (4 = Backpack, 0 = Bike Light).
    await page.addInitScript(() => {
      window.localStorage.setItem('cart-contents', JSON.stringify([4, 0]));
    });

    await checkoutPage.open();
    await checkoutPage.fillCustomerInfo(customer.firstName, customer.lastName, customer.postalCode);

    await expect(checkoutPage.itemPrices).toHaveCount(2);
    const prices = (await checkoutPage.itemPrices.allTextContents()).map((t) => parseFloat(t.replace('$', '')));
    const expectedSubtotal = prices.reduce((sum, price) => sum + price, 0);

    const subtotal = await checkoutPage.amountOf(checkoutPage.subtotalLabel);
    const tax = await checkoutPage.amountOf(checkoutPage.taxLabel);
    const total = await checkoutPage.amountOf(checkoutPage.totalLabel);

    expect(subtotal).toBeCloseTo(expectedSubtotal, 2);
    expect(total).toBeCloseTo(subtotal + tax, 2);
  });
});
