import { test, expect } from '../fixtures';
import { ACCOUNTS } from '../data/accounts';

test.describe('Account', () => {
  test('ES-16 the account page greets the signed-in customer @smoke', async ({ accountPage, page }) => {
    await accountPage.goto();

    await expect(accountPage.welcome).toHaveText(new RegExp(`Welcome, ${ACCOUNTS.customer.name}`, 'i'));
    await expect(page.getByText(ACCOUNTS.customer.email)).toBeVisible();
    await expect(accountPage.ordersHeading).toBeVisible();
  });

  test('ES-17 my orders opens the orders table with at least one row @regression', async ({ page, navBar }) => {
    await page.goto('/account');
    await navBar.myOrders.click();

    await expect(page).toHaveURL(/\/orders|\/account/);
    await expect(page.getByRole('heading', { name: 'My orders' })).toBeVisible();
    await expect(page.getByRole('table')).toBeVisible();
    await expect(page.getByRole('row').nth(1)).toBeVisible();
  });
});
