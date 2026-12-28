import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { ACCOUNTS } from '../data/accounts';

// These tests start with no saved session at all.
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login', () => {
  test('ES-13 a wrong password shows the error and stays on the login page @smoke', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(ACCOUNTS.customer.email, 'not-the-password');

    await expect(login.error).toHaveText('Invalid email or password');
    await expect(page).toHaveURL(/\/login$/);
    await expect(page.getByRole('heading', { name: 'Log in' })).toBeVisible();
  });

  test('ES-14 a guest opening the account page is sent to the login page @regression', async ({ page }) => {
    await page.goto('/account');

    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByRole('heading', { name: 'Log in' })).toBeVisible();
    await expect(page.getByRole('alert')).toHaveCount(0);
  });

  test('ES-15 a valid login lands on the account page of that customer @regression', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(ACCOUNTS.customer.email, ACCOUNTS.customer.password);

    await expect(page).toHaveURL(/\/account$/);
    await expect(page.getByRole('heading', { name: new RegExp(`^Welcome, ${ACCOUNTS.customer.name}$`, 'i') })).toBeVisible();
    await expect(page.getByText(ACCOUNTS.customer.email)).toBeVisible();
    await expect(page.getByRole('alert')).toHaveCount(0);
  });
});
