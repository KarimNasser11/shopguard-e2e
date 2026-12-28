import { test, expect } from '../fixtures';

test.describe('Product details', () => {
  test('ES-05 the card shows the product price @regression', async ({ productsPage }) => {
    await productsPage.search('mouse');

    await expect(productsPage.card('Wireless Mouse').price).toHaveText('250.00 EGP');
  });

  test('ES-06 opening a product from its card shows the product page @smoke', async ({ productsPage, productDetailPage }) => {
    await productsPage.search('mouse');
    await productsPage.card('Wireless Mouse').title.click();

    await expect(productDetailPage.heading('Wireless Mouse')).toBeVisible();
    await expect(productDetailPage.price).toHaveText('250.00 EGP');
    await expect(productDetailPage.stockStatus).toHaveText('In stock');
    await expect(productDetailPage.addToCart).toBeEnabled();
  });

  test('ES-07 a product without stock says it is out of stock @regression', async ({ productsPage }) => {
    await productsPage.search('headphones');

    await expect(productsPage.card('Wireless Headphones').root).toContainText('Out of stock');
  });
});
