import { Page, Locator } from '@playwright/test';

export class SideMenu {
  readonly page: Page;
  readonly openButton: Locator;
  readonly closedMenu: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.openButton = page.getByRole('button', { name: 'Open Menu' });
    this.closedMenu = page.locator('.bm-menu-wrap[hidden]');
    this.logoutLink = page.getByTestId('logout-sidebar-link');
  }

  /**
   * Waits until the closed menu is fully hidden before opening it.
   * Works around BUG-04 (docs/bug-reports.md): if "Open Menu" is clicked about half a second
   * after the page loads, the app can leave the opened menu hidden.
   */
  async open() {
    await this.closedMenu.waitFor({ state: 'attached' });
    await this.openButton.click();
  }

  /** Clicks Logout; the menu must already be open */
  async logout() {
    await this.logoutLink.click();
  }
}
