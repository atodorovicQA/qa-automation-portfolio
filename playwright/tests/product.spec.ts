// spec: specs/account-and-product.md
// seed: tests/seed.spec.ts

import type { Locator } from '@playwright/test';
import { test, expect } from '../fixtures/fixtures';
import type { ProductDetailsPage } from '../pages/ProductDetailsPage';

type ProductInfo = {
  name: string;
  description: string;
  price: string;
  imageSrc: string;
  imageAlt: string;
};

/** Reads a product card on the list and checks that no value is empty */
async function readCard(card: Locator): Promise<ProductInfo> {
  // The list uses inventory-item-<slug>-img for the image
  const image = card.getByTestId(/^inventory-item-.+-img$/);
  const info: ProductInfo = {
    name: await card.getByTestId('inventory-item-name').innerText(),
    description: await card.getByTestId('inventory-item-desc').innerText(),
    price: await card.getByTestId('inventory-item-price').innerText(),
    imageSrc: (await image.getAttribute('src')) ?? '',
    imageAlt: (await image.getAttribute('alt')) ?? '',
  };

  for (const [field, value] of Object.entries(info)) {
    expect(value.trim(), `${field} on the product card`).not.toBe('');
  }
  return info;
}

async function expectDetails(details: ProductDetailsPage, expected: ProductInfo) {
  await expect(details.name).toHaveText(expected.name);
  await expect(details.description).toHaveText(expected.description);
  await expect(details.price).toHaveText(expected.price);
  await expect(details.image).toHaveAttribute('src', expected.imageSrc);
  await expect(details.image).toHaveAttribute('alt', expected.imageAlt);
}

/**
 * Data-driven: one test definition, run once for every product.
 * The label is only used in the test title.
 */
const productCases = [
  { itemId: 4, label: 'Backpack' },
  { itemId: 0, label: 'Bike Light' },
  { itemId: 1, label: 'Bolt T-Shirt' },
  { itemId: 5, label: 'Fleece Jacket' },
  { itemId: 2, label: 'Onesie' },
  { itemId: 3, label: 'Red T-Shirt' },
];

test.describe('Product details', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.open();
  });

  for (const { itemId, label } of productCases) {
    test(`TC-14: details page shows the same data as the list for ${label}`, { tag: '@regression' }, async ({ page, inventoryPage, productDetailsPage }) => {
      // 1. Read the product card on the list
      const nameLink = page.getByTestId(`item-${itemId}-title-link`);
      const listed = await readCard(inventoryPage.items.filter({ has: nameLink }));

      // 2. Open the details page by clicking the name
      await nameLink.click();
      await expect(page).toHaveURL(`/inventory-item.html?id=${itemId}`);

      // 3. Compare the details page with the list
      await expectDetails(productDetailsPage, listed);
      await expect
        .poll(() => productDetailsPage.image.evaluate((img: HTMLImageElement) => img.naturalWidth))
        .toBeGreaterThan(0);
    });
  }

  test('TC-14: product details page opens by clicking the image', { tag: '@regression' }, async ({ page, inventoryPage, productDetailsPage }) => {
    // 1. Read the product card on the list
    const imageLink = page.getByTestId('item-0-img-link');
    const listed = await readCard(inventoryPage.items.filter({ has: imageLink }));

    // 2. Open the details page by clicking the image
    await imageLink.click();
    await expect(page).toHaveURL('/inventory-item.html?id=0');
    await expectDetails(productDetailsPage, listed);
  });
});
