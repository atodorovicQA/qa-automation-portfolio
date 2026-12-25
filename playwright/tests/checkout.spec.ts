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

  /**
   * Data-driven: the same validation test runs once per required field.
   */
  const validationCases = [
    { id: 'TC-08', field: 'first name', data: { ...customer, firstName: '' }, error: messages.firstNameRequired },
    { id: 'TC-09', field: 'last name', data: { ...customer, lastName: '' }, error: messages.lastNameRequired },
    { id: 'TC-10', field: 'postal code', data: { ...customer, postalCode: '' }, error: messages.postalCodeRequired },
  ];

  for (const { id, field, data, error } of validationCases) {
    test(`${id}: checkout requires a ${field}`, { tag: '@regression' }, async ({ page, checkoutPage }) => {
      await checkoutPage.fillCustomerInfo(data.firstName, data.lastName, data.postalCode);

      await expect(checkoutPage.errorMessage).toHaveText(error);
      await expect(page).toHaveURL(/checkout-step-one\.html/);
    });
  }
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
