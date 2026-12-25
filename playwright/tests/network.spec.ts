import { test, expect } from '../fixtures/fixtures';
import { products } from '../utils/testData';

test.describe('Network interception', () => {
  test('TC-16: shop stays usable when product images fail to load', { tag: '@regression' }, async ({ page, inventoryPage }) => {
    // Every image request is aborted, as if the image server were down
    await page.route('**/*.{png,jpg,jpeg,svg}', (route) => route.abort());

    await inventoryPage.open();
    await expect(inventoryPage.items).toHaveCount(6);

    await inventoryPage.addToCart(products.backpack);
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  // The next two tests use Playwright's official demo page, which loads its list from a real API
  test('TC-17: page shows data from a mocked API response', { tag: '@regression' }, async ({ page }) => {
    await page.route('*/**/api/v1/fruits', async (route) => {
      await route.fulfill({ json: [{ name: 'Mocked Mango', id: 1 }] });
    });

    await page.goto('https://demo.playwright.dev/api-mocking');

    await expect(page.getByText('Mocked Mango')).toBeVisible();
  });

  test('TC-18: real API response can be modified before it reaches the page', { tag: '@regression' }, async ({ page }) => {
    await page.route('*/**/api/v1/fruits', async (route) => {
      const response = await route.fetch();
      const json = await response.json();
      json.push({ name: 'Injected Kiwi', id: 999 });
      await route.fulfill({ response, json });
    });

    await page.goto('https://demo.playwright.dev/api-mocking');

    await expect(page.getByText('Injected Kiwi')).toBeVisible();
  });
});
