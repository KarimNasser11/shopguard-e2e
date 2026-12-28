import { test, expect } from '../fixtures';
import { ACCOUNTS } from '../data/accounts';

test.describe('Roles: the two customers', () => {
  test('ES-18 the second customer sees their own account, never the first one\'s @smoke', async ({ secondCustomerPage, page, accountPage }) => {
    await secondCustomerPage.goto('/account');
    await accountPage.goto();

    // Same build, two sessions: each session shows its own customer and only its own.
    await expect(secondCustomerPage.getByRole('heading', { name: /welcome/i })).toContainText(ACCOUNTS.secondCustomer.name);
    await expect(secondCustomerPage.getByText(ACCOUNTS.secondCustomer.email)).toBeVisible();
    await expect(secondCustomerPage.getByText(ACCOUNTS.customer.email)).toHaveCount(0);

    await expect(page.getByRole('heading', { name: /welcome/i })).toContainText(ACCOUNTS.customer.name);
    await expect(page.getByText(ACCOUNTS.customer.email)).toBeVisible();
    await expect(page.getByText(ACCOUNTS.secondCustomer.email)).toHaveCount(0);
  });

  test('ES-19 a customer opening the admin area directly is denied @regression', async ({ page, navBar }) => {
    const response = await page.goto('/admin');

    // This build reports features.admin=false, so the shop has no admin area for anyone: a real 404 page.
    expect(response?.status()).toBe(404);
    await expect(page.getByText(/not found/i)).toBeVisible();
    await expect(navBar.adminLink).toHaveCount(0);
  });

  test('ES-20 no customer sees an admin link in the navigation @regression', async ({ page, navBar }) => {
    await page.goto('/products');

    await expect(navBar.adminLink).toHaveCount(0);
    await expect(navBar.myAccount).toBeVisible();
    await expect(navBar.cartBadge).toBeVisible();
  });
});

// The same denial, driven by switching the role for the whole file section rather than opening a second context.
test.describe('Roles: second customer session', () => {
  test.use({ storageState: 'playwright/.auth/second.json' });

  test('ES-19b the second customer is denied the admin area too @regression', async ({ page }) => {
    const response = await page.goto('/admin');

    expect(response?.status()).toBe(404);
    await expect(page.getByText(/not found/i)).toBeVisible();
  });
});
