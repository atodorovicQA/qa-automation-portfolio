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
const byNumber = (a: number, b: number) => a - b;
const byText = (a: string, b: string) => a.localeCompare(b);

const sortCases = [
  { id: 'TC-06', option: 'lohi', label: 'price from low to high', by: 'price', compare: byNumber },
  { id: 'TC-19', option: 'hilo', label: 'price from high to low', by: 'price', compare: (a: number, b: number) => b - a },
  { id: 'TC-20', option: 'az', label: 'name from A to Z', by: 'name', compare: byText },
  { id: 'TC-15', option: 'za', label: 'name from Z to A', by: 'name', compare: (a: string, b: string) => b.localeCompare(a) },
] as const;

test.describe('Product sorting', () => {
  for (const sortCase of sortCases) {
    test(`${sortCase.id}: products can be sorted by ${sortCase.label}`, { tag: '@regression' }, async ({ inventoryPage }) => {
      await inventoryPage.open();
      await inventoryPage.sortBy(sortCase.option);

      if (sortCase.by === 'price') {
        const prices = await inventoryPage.getPrices();
        expect(prices).toEqual([...prices].sort(sortCase.compare as (a: number, b: number) => number));
      } else {
        const names = await inventoryPage.getNames();
        expect(names).toEqual([...names].sort(sortCase.compare as (a: string, b: string) => number));
      }
    });
  }
});
