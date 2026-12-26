import { test, expect } from '../fixtures/fixtures';

test('seed: logged-in product list', async ({ inventoryPage }) => {
  await inventoryPage.open();
  await expect(inventoryPage.title).toHaveText('Products');
});