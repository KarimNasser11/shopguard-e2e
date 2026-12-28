import type { Locator } from '@playwright/test';

export class ProductCard {
  readonly root: Locator;
  readonly title: Locator;
  readonly price: Locator;
  readonly addToCart: Locator;

  constructor(root: Locator) {
    this.root = root;
    this.title = root.getByRole('heading');
    this.price = root.getByTestId('product-card-price');
    this.addToCart = root.getByRole('button', { name: 'Add to cart' });
  }

  async add(): Promise<void> {
    await this.addToCart.click();
  }
}
