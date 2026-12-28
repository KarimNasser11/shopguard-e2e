import type { Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly email: Locator;
  readonly password: Locator;
  readonly submit: Locator;
  readonly error: Locator;

  constructor(page: Page) {
    this.page = page;
    this.email = page.getByLabel('Email');
    // The shop labels Email with a real <label for>, but renders the password caption as a bare
    // <span class="label-text"> and gives the input no aria-label and no placeholder, so the field has no
    // accessible name and getByLabel('Password') matches nothing (defect DEF-A11Y-01 in test-plan.md).
    // input[name="password"] is used here, and only here, because of that defect.
    this.password = page.locator('input[name="password"]');
    this.submit = page.getByRole('button', { name: 'Log in' });
    this.error = page.getByRole('alert');
  }

  async goto(): Promise<void> {
    await this.page.goto('/login');
  }

  async login(email: string, password: string): Promise<void> {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.submit.click();
  }
}
