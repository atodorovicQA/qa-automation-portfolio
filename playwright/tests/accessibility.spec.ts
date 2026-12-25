import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '../fixtures/fixtures';
import { products } from '../utils/testData';

/** WCAG 2.1 level A and AA rules */
const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];

/**
 * Accessibility issues that are already reported and accepted, by axe rule id.
 * They are left out of the check so the test fails only on new problems.
 */
const KNOWN_ISSUES: string[] = [];

/** Runs axe on the current page, attaches the full result to the report and returns blocking issues */
async function blockingViolations(page: import('@playwright/test').Page, name: string) {
  const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();

  await test.info().attach(`axe-results-${name}.json`, {
    body: JSON.stringify(results.violations, null, 2),
    contentType: 'application/json',
  });

  return results.violations
    .filter((v) => v.impact === 'critical' || v.impact === 'serious')
    .filter((v) => !KNOWN_ISSUES.includes(v.id))
    .map((v) => `${v.id} (${v.impact}): ${v.help} – ${v.nodes.length} element(s)`);
}

test.describe('Accessibility (axe, WCAG 2.1 AA)', () => {
  test.describe('logged out', () => {
    test.use({ storageState: { cookies: [], origins: [] } });

    test('A11Y-01: login page has no serious accessibility issues', { tag: ['@regression', '@a11y'] }, async ({ loginPage, page }) => {
      await loginPage.open();
      expect(await blockingViolations(page, 'login')).toEqual([]);
    });
  });

  test('A11Y-02: product list has no serious accessibility issues', { tag: ['@regression', '@a11y'] }, async ({ inventoryPage, page }) => {
    await inventoryPage.open();
    expect(await blockingViolations(page, 'inventory')).toEqual([]);
  });

  test('A11Y-03: checkout form has no serious accessibility issues', { tag: ['@regression', '@a11y'] }, async ({ inventoryPage, cartPage, page }) => {
    await inventoryPage.open();
    await inventoryPage.addToCart(products.backpack);
    await inventoryPage.openCart();
    await cartPage.checkout();
    expect(await blockingViolations(page, 'checkout')).toEqual([]);
  });
});
