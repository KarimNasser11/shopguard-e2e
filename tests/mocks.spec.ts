import { test, expect } from '../fixtures';
import { buildSearchTerm } from '../data/shop-data.factory';

/**
 * The search page fetches `/api/products?q=...` and renders the result itself (js/search.js), so these tests
 * mock the API response the page really calls rather than inventing an HTML page.
 */
test.describe('Mocked network states', () => {
  test('ES-21 an empty product list shows the empty state @regression', async ({ page, productsPage }) => {
    const { term } = buildSearchTerm();
    await page.route('**/api/products**', (route) =>
      route.fulfill({ status: 200, contentType: 'application/json', body: '[]' }),
    );

    await productsPage.search(term);

    await expect(productsPage.emptyMessage).toBeVisible();
    await expect(productsPage.cards).toHaveCount(0);
  });

  test('ES-22 a failing product request shows the error status and no cards @regression', async ({ page, productsPage }) => {
    const { term } = buildSearchTerm();
    await page.route('**/api/products**', (route) =>
      route.fulfill({ status: 500, contentType: 'application/json', body: '{"error":"INTERNAL","message":"boom"}' }),
    );

    await productsPage.search(term);

    await expect(page.getByText('We could not search the products. Please try again.')).toBeVisible();
    await expect(productsPage.cards).toHaveCount(0);
    await expect(productsPage.resultsHeading).toBeVisible();
  });
});
