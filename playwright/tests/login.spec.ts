import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { users, messages } from '../utils/testData';

test.describe('Login', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.open();
  });

  test('TC-01: user can log in with valid credentials', async ({ page }) => {
    await loginPage.login(users.standard.username, users.standard.password);

    const inventory = new InventoryPage(page);
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventory.title).toHaveText('Products');
  });

  test('TC-02: locked out user sees an error message', async () => {
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);

    await expect(loginPage.errorMessage).toHaveText(messages.lockedOut);
  });

  test('TC-03: invalid credentials show an error message', async () => {
    await loginPage.login(users.invalid.username, users.invalid.password);

    await expect(loginPage.errorMessage).toHaveText(messages.invalidCredentials);
  });
});
