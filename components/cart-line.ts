import type { Locator } from '@playwright/test';

export class CartLine {
  readonly root: Locator;
  readonly title: Locator;
  readonly lineTotal: Locator;
  readonly quantity: Locator;

  constructor(root: Locator) {
    this.root = root;
    this.title = root.getByRole('link');
    this.lineTotal = root.getByTestId('line-total');
    this.quantity = root.getByRole('spinbutton');
  }
}
