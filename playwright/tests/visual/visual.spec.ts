import { test, expect } from '../../fixtures/fixtures';

/**
 * Visual regression: each page is compared pixel by pixel with an approved
 * baseline image in tests/__screenshots__. A difference above 1% fails the test,
 * and the HTML report shows the expected, actual and diff images side by side.
 *
 * Baselines are created on Linux by the "Update visual baselines" workflow.
 */
test.describe('Visual regression – logged out', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('VIS-01: login page matches the baseline', { tag: '@visual' }, async ({ loginPage, page }) => {
    await loginPage.open();
    await expect(page).toHaveScreenshot('login-page.png', { fullPage: true });
  });
});

test.describe('Visual regression – logged in', () => {
  test('VIS-02: product list matches the baseline', { tag: '@visual' }, async ({ inventoryPage, page }) => {
    await inventoryPage.open();
    await expect(page).toHaveScreenshot('inventory-page.png', { fullPage: true });
  });

  test('VIS-03: a single product card matches the baseline', { tag: '@visual' }, async ({ inventoryPage }) => {
    await inventoryPage.open();
    await expect(inventoryPage.items.first()).toHaveScreenshot('product-card.png');
  });
});
