import { test, expect } from '../fixtures';
import { buildCouponCode } from '../data/shop-data.factory';

test.describe('Cart', () => {
  test('ES-08 adding a product updates the cart badge @smoke', async ({ cartWithMouse, cartPage }) => {
    await expect(cartPage.badge).toHaveText('1');

    await cartPage.goto();
    await expect(cartPage.cartLine(cartWithMouse.productName).root).toHaveCount(1);
  });

  test('ES-09 the cart lists the line, its total and the subtotal @regression', async ({ cartWithMouse, cartPage }) => {
    await cartPage.goto();

    await expect(cartPage.heading).toBeVisible();
    const line = cartPage.cartLine(cartWithMouse.productName);
    await expect(line.root).toHaveCount(1);
    await expect(line.title).toHaveText(cartWithMouse.productName);
    await expect(line.lineTotal).toHaveText('250.00 EGP');
    await expect(cartPage.subtotal).toHaveText('250.00 EGP');
  });

  test('ES-10 raising the quantity updates the line total and the subtotal @regression', async ({ cartWithMouse, cartPage }) => {
    await cartPage.goto();
    await cartPage.setQuantity(cartWithMouse.productName, 2);

    const line = cartPage.cartLine(cartWithMouse.productName);
    await expect(line.quantity).toHaveValue('2');
    await expect(line.lineTotal).toHaveText('500.00 EGP');
    await expect(cartPage.subtotal).toHaveText('500.00 EGP');
  });

  test('ES-11 removing the line empties the cart and resets the badge @regression', async ({ cartWithMouse, cartPage }) => {
    await cartPage.goto();
    await cartPage.remove(cartWithMouse.productName);

    await expect(cartPage.emptyMessage).toBeVisible();
    await expect(cartPage.lines).toHaveCount(0);
    await expect(cartPage.badge).toHaveText('0');
  });

  test('ES-12 an unknown coupon code is not applied @regression', async ({ cartWithMouse, cartPage }) => {
    const coupon = buildCouponCode();
    await cartPage.goto();

    await cartPage.applyCoupon(coupon.code);

    // The shop answers with an error message, applies nothing, and leaves the money where it was.
    await expect(cartPage.couponMessage).toBeVisible();
    await expect(cartPage.appliedCoupon).toBeHidden();
    await expect(cartPage.couponInput).toHaveValue(coupon.code);
    await expect(cartPage.discount).toHaveText('0.00 EGP');
    await expect(cartPage.subtotal).toHaveText('250.00 EGP');
    await expect(cartPage.orderTotal).toHaveText('310.00 EGP'); // 250.00 plus 60.00 shipping
  });
});
