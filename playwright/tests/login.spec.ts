import { test, expect } from '../fixtures/fixtures';
import { users, messages } from '../utils/testData';

// Login tests must start logged out, so they ignore the saved session
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('TC-01: user can log in with valid credentials', { tag: '@smoke' }, async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login(users.standard.username, users.standard.password);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('TC-02: locked out user sees an error message', { tag: '@regression' }, async ({ loginPage }) => {
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);

    await expect(loginPage.errorMessage).toHaveText(messages.lockedOut);
  });

  test('TC-03: invalid credentials show an error message', { tag: '@regression' }, async ({ loginPage }) => {
    await loginPage.login(users.invalid.username, users.invalid.password);

    await expect(loginPage.errorMessage).toHaveText(messages.invalidCredentials);
  });
});
