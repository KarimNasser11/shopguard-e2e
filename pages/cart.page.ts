import type { Locator, Page } from '@playwright/test';
import { CartLine } from '../components/cart-line';

export class CartPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly lines: Locator;
  readonly badge: Locator;
  readonly subtotal: Locator;
  readonly shipping: Locator;
  readonly orderTotal: Locator;
  readonly emptyMessage: Locator;
  readonly couponInput: Locator;
  readonly applyCouponButton: Locator;
  readonly appliedCoupon: Locator;
  readonly discount: Locator;
  readonly couponMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Your cart' });
    this.lines = page.getByTestId('cart-line');
    this.badge = page.getByTestId('cart-count');
    this.subtotal = page.getByTestId('cart-subtotal');
    this.shipping = page.getByTestId('cart-shipping');
    this.orderTotal = page.getByTestId('cart-total');
    this.emptyMessage = page.getByText('Your cart is empty.');
    this.couponInput = page.getByLabel('Coupon code');
    this.applyCouponButton = page.getByRole('button', { name: 'Apply' });
    this.appliedCoupon = page.getByTestId('applied-coupon');
    this.discount = page.getByTestId('cart-discount');
    this.couponMessage = page.getByRole('alert');
  }

  async goto(): Promise<void> {
    await this.page.goto('/cart');
  }

  /** The cart line as a component, so the line's own locators live in one place. */
  cartLine(name: string): CartLine {
    return new CartLine(this.lines.filter({ hasText: name }));
  }

  line(name: string): Locator {
    return this.lines.filter({ hasText: name });
  }

  async setQuantity(name: string, quantity: number): Promise<void> {
    const input = this.cartLine(name).quantity;
    await input.fill(String(quantity));
    await input.blur();
  }

  async remove(name: string): Promise<void> {
    await this.lines.filter({ hasText: name }).getByRole('button', { name: 'Remove' }).click();
  }

  async applyCoupon(code: string): Promise<void> {
    await this.couponInput.fill(code);
    await this.applyCouponButton.click();
  }

  /**
   * Empties the cart through the UI. Used by fixture teardown, so it has to work whether or not the test left
   * a line behind, and it must not swallow an error: if a Remove click fails, the failure surfaces.
   */
  async clear(): Promise<void> {
    await this.goto();
    while ((await this.lines.count()) > 0) {
      await this.lines.first().getByRole('button', { name: 'Remove' }).click();
    }
  }
}
