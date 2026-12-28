import type { Locator, Page } from '@playwright/test';

/** The header. Every locator is scoped to the header's own root, so a match elsewhere cannot satisfy it. */
export class NavBar {
  readonly root: Locator;
  readonly cartBadge: Locator;
  readonly myOrders: Locator;
  readonly myAccount: Locator;
  readonly logOut: Locator;
  readonly adminLink: Locator;

  constructor(page: Page) {
    this.root = page.getByRole('banner');
    this.cartBadge = this.root.getByTestId('cart-count');
    this.myOrders = this.root.getByRole('link', { name: 'My orders' });
    this.myAccount = this.root.getByRole('link', { name: 'My account' });
    this.logOut = this.root.getByRole('button', { name: 'Log out' });
    this.adminLink = this.root.getByRole('link', { name: /admin/i });
  }
}
