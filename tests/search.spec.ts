import { test, expect } from '../fixtures';
import { buildSearchTerm } from '../data/shop-data.factory';

test.describe('Search', () => {
  test('ES-01 a search by name returns exactly the matching card @smoke', async ({ productsPage }) => {
    await productsPage.searchFromBox('mouse');

    const card = { root: productsPage.cards, title: productsPage.cards.getByRole('heading') };
    await expect(card.root).toHaveCount(1);
    await expect(card.title).toHaveText('Wireless Mouse');
    await expect(card.price).toHaveText('250.00 EGP');
  });

  test('ES-02 a search with no matches shows the empty state @regression', async ({ productsPage }) => {
    const { term } = buildSearchTerm();
    await productsPage.search(term);

    await expect(productsPage.emptyMessage).toBeVisible();
    await expect(productsPage.cards).toHaveCount(0);
  });

  test('ES-03 search ignores upper case @regression', async ({ productsPage }) => {
    await productsPage.search('MOUSE');

    await expect(productsPage.card('Wireless Mouse').root).toHaveCount(1);
    // Every card on the page must match the term, in either case.
    await expect(productsPage.cards.filter({ hasNotText: /mouse/i })).toHaveCount(0);
  });

  test('ES-04 the products page lists at least four products @smoke', async ({ productsPage }) => {
    await productsPage.goto();

    await expect(productsPage.cards.nth(3)).toBeVisible();
    await expect(productsPage.cards.nth(0)).toBeVisible();
  });
});
