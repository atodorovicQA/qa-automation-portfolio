import { test, expect } from '../fixtures/fixtures';
import { products } from '../utils/testData';

test.describe('Products and cart', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    // Already logged in through storageState, so the test goes straight to the product list
    await inventoryPage.open();
  });

  test('TC-04: adding products updates the cart badge and cart content', { tag: '@smoke' }, async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(products.backpack);
    await inventoryPage.addToCart(products.bikeLight);
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.openCart();
    await expect(cartPage.cartItems).toHaveCount(2);
    await expect(cartPage.itemNames).toContainText(['Sauce Labs Backpack', 'Sauce Labs Bike Light']);
  });

  test('TC-05: removing a product empties the cart badge', { tag: '@regression' }, async ({ inventoryPage }) => {
    await inventoryPage.addToCart(products.backpack);
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.removeFromCart(products.backpack);
    await expect(inventoryPage.cartBadge).toHaveCount(0);
  });
});

/**
 * Data-driven: one test definition, run once for every sort option.
 */
const priceSortCases = [
  { id: 'TC-06', option: 'lohi', label: 'price from low to high', compare: (a: number, b: number) => a - b },
  { id: 'TC-19', option: 'hilo', label: 'price from high to low', compare: (a: number, b: number) => b - a },
] as const;

const nameSortCases = [
  { id: 'TC-20', option: 'az', label: 'name from A to Z', compare: (a: string, b: string) => a.localeCompare(b) },
  { id: 'TC-15', option: 'za', label: 'name from Z to A', compare: (a: string, b: string) => b.localeCompare(a) },
] as const;

test.describe('Product sorting', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.open();
  });

  for (const { id, option, label, compare } of priceSortCases) {
    test(`${id}: products can be sorted by ${label}`, { tag: '@regression' }, async ({ inventoryPage }) => {
      await inventoryPage.sortBy(option);

      const prices = await inventoryPage.getPrices();
      expect(prices).toEqual([...prices].sort(compare));
    });
  }

  for (const { id, option, label, compare } of nameSortCases) {
    test(`${id}: products can be sorted by ${label}`, { tag: '@regression' }, async ({ inventoryPage }) => {
      await inventoryPage.sortBy(option);

      const names = await inventoryPage.getNames();
      expect(names).toEqual([...names].sort(compare));
    });
  }
});
