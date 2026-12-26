import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly errorMessage: Locator;
  readonly completeHeader: Locator;
  readonly itemPrices: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.getByTestId('firstName');
    this.lastNameInput = page.getByTestId('lastName');
    this.postalCodeInput = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.finishButton = page.getByTestId('finish');
    this.errorMessage = page.getByTestId('error');
    this.completeHeader = page.locator('.complete-header');
    this.itemPrices = page.locator('.inventory_item_price');
    this.subtotalLabel = page.locator('.summary_subtotal_label');
    this.taxLabel = page.locator('.summary_tax_label');
    this.totalLabel = page.locator('.summary_total_label');
  }

  async open() {
    await this.page.goto('/checkout-step-one.html');
  }

  /**
   * Fills the form and checks that every field kept its value before continuing.
   * In WebKit a value typed right after the page opens was sometimes lost,
   * so the fill is retried until all three fields show what the test expects.
   */
  async fillCustomerInfo(firstName: string, lastName: string, postalCode: string) {
    const fields: [Locator, string][] = [
      [this.firstNameInput, firstName],
      [this.lastNameInput, lastName],
      [this.postalCodeInput, postalCode],
    ];

    await expect(async () => {
      for (const [input, value] of fields) {
        await input.fill(value);
      }
      for (const [input, value] of fields) {
        await expect(input).toHaveValue(value, { timeout: 1_000 });
      }
    }).toPass({ timeout: 10_000 });

    await this.continueButton.click();
  }

  async finish() {
    await this.finishButton.click();
  }

  /** Reads an amount such as "Item total: $39.98" as a number */
  async amountOf(label: Locator): Promise<number> {
    const text = (await label.textContent()) ?? '';
    return parseFloat(text.split('$')[1]);
  }
}
