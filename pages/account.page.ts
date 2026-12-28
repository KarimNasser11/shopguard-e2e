import type { Locator, Page } from '@playwright/test';

export class AccountPage {
  readonly page: Page;
  readonly welcome: Locator;
  readonly ordersHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.welcome = page.getByRole('heading', { name: /welcome/i });
    this.ordersHeading = page.getByRole('heading', { name: 'My orders' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/account');
  }
}
