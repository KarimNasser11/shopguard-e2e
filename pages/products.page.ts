import type { Locator, Page } from '@playwright/test';
import { ProductCard } from '../components/product-card';

export class ProductsPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly cards: Locator;
  readonly emptyMessage: Locator;
  readonly resultsHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByRole('searchbox', { name: 'Search products' });
    this.searchButton = page.getByRole('button', { name: 'Search', exact: true });
    this.cards = page.getByTestId('product-card');
    this.emptyMessage = page.getByText('No products found');
    this.resultsHeading = page.getByRole('heading', { name: 'Search results' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/products');
  }

  /** Searches the way a person does: type in the box, press the button. */
  async searchFromBox(term: string): Promise<void> {
    await this.page.goto('/products');
    await this.searchInput.fill(term);
    await this.searchButton.click();
    await this.resultsHeading.waitFor();
  }

  async search(term: string): Promise<void> {
    await this.page.goto(`/search?q=${encodeURIComponent(term)}`);
  }

  card(name: string): ProductCard {
    return new ProductCard(this.cards.filter({ hasText: name }));
  }
}
