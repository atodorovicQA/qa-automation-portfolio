// spec: specs/account-and-product.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/fixtures';
import { users, products, messages } from '../utils/testData';

test.describe('Account', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    // Already logged in through storageState, so the test goes straight to the product list
    await inventoryPage.open();
  });

  test('TC-12: cart content is kept after logout and login again', { tag: '@regression' }, async ({ page, loginPage, inventoryPage, cartPage, sideMenu }) => {
    const expectedCart = [
      { name: 'Sauce Labs Backpack', price: '$29.99' },
      { name: 'Sauce Labs Bike Light', price: '$9.99' },
    ];

    const expectCartContent = async () => {
      await expect(page).toHaveURL('/cart.html');
      await expect(cartPage.cartItems).toHaveCount(expectedCart.length);
      for (const { name, price } of expectedCart) {
        const item = cartPage.cartItems.filter({ hasText: name });
        await expect(item.getByTestId('inventory-item-name')).toHaveText(name);
        await expect(item.getByTestId('item-quantity')).toHaveText('1');
        await expect(item.getByTestId('inventory-item-price')).toHaveText(price);
      }
    };

    // The cart starts empty
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.cartBadge).toHaveCount(0);

    // 1. Add the Backpack and the Bike Light
    await inventoryPage.addToCart(products.backpack);
    await inventoryPage.addToCart(products.bikeLight);
    await expect(inventoryPage.cartBadge).toHaveText('2');
    await expect(page.getByTestId(`remove-${products.backpack}`)).toHaveText('Remove');
    await expect(page.getByTestId(`remove-${products.bikeLight}`)).toHaveText('Remove');

    // 2. Open the cart
    await inventoryPage.openCart();
    await expectCartContent();

    // 3. Log out
    await sideMenu.open();
    await sideMenu.logout();
    await expect(page).toHaveURL('/');
    await expect(loginPage.loginButton).toBeVisible();

    // 4. Log in again in the same page, so the stored cart is still there
    await loginPage.login(users.standard.username, users.standard.password);
    await expect(page).toHaveURL('/inventory.html');
    await expect(inventoryPage.cartBadge).toHaveText('2');
    await expect(page.getByTestId(`remove-${products.backpack}`)).toHaveText('Remove');
    await expect(page.getByTestId(`remove-${products.bikeLight}`)).toHaveText('Remove');
    // The other four products can still be added
    await expect(inventoryPage.items.getByTestId(/^remove-/)).toHaveCount(2);
    await expect(inventoryPage.items.getByTestId(/^add-to-cart-/)).toHaveText(Array(4).fill('Add to cart'));

    // 5. The cart has the same content as before logout
    await inventoryPage.openCart();
    await expectCartContent();
  });

  test('TC-13: logout returns to the login page, and opening /inventory.html afterwards requires login', { tag: '@regression' }, async ({ page, loginPage, inventoryPage, sideMenu }) => {
    // 1. Open the menu
    await sideMenu.open();
    await expect(sideMenu.logoutLink).toBeVisible();

    // 2. Log out
    await sideMenu.logout();
    await expect(page).toHaveURL('/');
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.errorMessage).toHaveCount(0);

    // 3. Open the product list directly
    await inventoryPage.open();
    await expect(page).toHaveURL('/');
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText(messages.loginRequired);
    await expect(inventoryPage.items).toHaveCount(0);
  });
});
