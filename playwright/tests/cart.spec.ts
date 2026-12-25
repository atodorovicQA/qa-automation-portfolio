import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { users, products } from '../utils/testData';

test.describe('Products and cart', () => {
  let inventory: InventoryPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(users.standard.username, users.standard.password);
    inventory = new InventoryPage(page);
  });

  test('TC-04: adding products updates the cart badge and cart content', async ({ page }) => {
    await inventory.addToCart(products.backpack);
    await inventory.addToCart(products.bikeLight);
    await expect(inventory.cartBadge).toHaveText('2');

    await inventory.openCart();
    const cart = new CartPage(page);
    await expect(cart.cartItems).toHaveCount(2);
    await expect(cart.itemNames).toContainText(['Sauce Labs Backpack', 'Sauce Labs Bike Light']);
  });

  test('TC-05: removing a product empties the cart badge', async () => {
    await inventory.addToCart(products.backpack);
    await expect(inventory.cartBadge).toHaveText('1');

    await inventory.removeFromCart(products.backpack);
    await expect(inventory.cartBadge).toHaveCount(0);
  });

  test('TC-06: products can be sorted by price from low to high', async () => {
    await inventory.sortBy('lohi');

    const prices = await inventory.getPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });
});
