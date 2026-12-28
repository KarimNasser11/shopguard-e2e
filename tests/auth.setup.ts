import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { ACCOUNTS } from '../data/accounts';

const customerFile = 'playwright/.auth/customer.json';
const secondFile = 'playwright/.auth/second.json';

setup('authenticate as the customer', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(ACCOUNTS.customer.email, ACCOUNTS.customer.password);
  await expect(page.getByRole('heading', { name: new RegExp(`Welcome, ${ACCOUNTS.customer.name}`, 'i') })).toBeVisible();
  await expect(page.getByText(ACCOUNTS.customer.email)).toBeVisible();
  await page.context().storageState({ path: customerFile });
});

setup('authenticate as the second customer', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(ACCOUNTS.secondCustomer.email, ACCOUNTS.secondCustomer.password);
  await expect(page.getByRole('heading', { name: new RegExp(`Welcome, ${ACCOUNTS.secondCustomer.name}`, 'i') })).toBeVisible();
  await expect(page.getByText(ACCOUNTS.secondCustomer.email)).toBeVisible();
  await page.context().storageState({ path: secondFile });
});
