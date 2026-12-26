import { Page, Locator } from '@playwright/test';

export class ProductDetailsPage {
  readonly page: Page;
  readonly name: Locator;
  readonly description: Locator;
  readonly price: Locator;
  readonly image: Locator;

  constructor(page: Page) {
    this.page = page;
    // The URL changes before the details replace the list, and both pages share the data-test values
    // below. This id exists only on the details page, so assertions wait for that page to render.
    // (data-test="inventory-container" is on both pages and cannot be used here.)
    const container = page.locator('#inventory_item_container');
    this.name = container.getByTestId('inventory-item-name');
    this.description = container.getByTestId('inventory-item-desc');
    this.price = container.getByTestId('inventory-item-price');
    // The product list uses inventory-item-<slug>-img, the details page item-<slug>-img
    this.image = container.getByTestId(/^item-.+-img$/);
  }
}
