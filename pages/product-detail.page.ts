import type { Locator, Page } from '@playwright/test';

/** The single-product page, reached by opening a card. */
export class ProductDetailPage {
  readonly page: Page;
  readonly price: Locator;
  readonly stockStatus: Locator;
  readonly addToCart: Locator;

  constructor(page: Page) {
    this.page = page;
    this.price = page.getByTestId('product-price');
    this.stockStatus = page.getByTestId('stock-status');
    this.addToCart = page.getByRole('button', { name: 'Add to cart' });
  }

  heading(name: string): Locator {
    return this.page.getByRole('heading', { name, exact: true });
  }
}
