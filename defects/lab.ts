import type { Page } from '@playwright/test';

/**
 * The defect lab: one named defect at a time, injected from outside the e-shop.
 * `DEFECT=<name> npx playwright test ...` switches it on; with no DEFECT the suite
 * runs against the real app. Each defect uses a different injection technique:
 * page.route for a wrong price, page.addStyleTag for a broken layout,
 * page.evaluate for wrong text, page.route for a wrong cart total, and
 * page.evaluate for a missing product card.
 */
export const DEFECTS = ['wrong-price', 'hidden-layout', 'wrong-cart-empty', 'wrong-cart-total', 'missing-card', 'blocked-search'] as const;
export type DefectName = (typeof DEFECTS)[number];

export function activeDefect(): DefectName | undefined {
  const value = process.env.DEFECT;
  if (!value) return undefined;
  if (!DEFECTS.includes(value as DefectName)) {
    throw new Error(`Unknown DEFECT "${value}". Use one of: ${DEFECTS.join(', ')}.`);
  }
  return value as DefectName;
}

export async function injectDefect(page: Page, defect: DefectName): Promise<void> {
  switch (defect) {
    case 'wrong-price':
      // page.route: intercept the product data the page reads, not the page and its script.
      // A '**/search*' glob also matched /js/search.js, so the module was served as HTML and the
      // client-side render never ran; the price element was then missing instead of wrong.
      await page.route('**/api/products*', async (route) => {
        const response = await route.fetch();
        const items = await response.json();
        for (const item of items) if (item.name === 'Wireless Mouse') item.price = 260;
        await route.fulfill({ response, json: items });
      });
      break;

    case 'hidden-layout':
      // page.addStyleTag: the page renders but the main content is invisible.
      await page.addInitScript(() => {
        document.addEventListener('DOMContentLoaded', () => {
          const style = document.createElement('style');
          style.textContent = 'main { display: none !important; }';
          document.head.appendChild(style);
        });
      });
      break;

    case 'wrong-cart-empty':
      // page.route: the cart says the wrong words when it is empty.
      await page.route('**/cart', async (route) => {
        const response = await route.fetch();
        const body = (await response.text()).replace('Your cart is empty.', 'Nothing here.');
        await route.fulfill({ status: response.status(), contentType: 'text/html', body });
      });
      break;

    case 'blocked-search':
      // page.route + abort: the search request never reaches the server.
      await page.route('**/search*', (route) => route.abort('failed'));
      break;

    case 'wrong-price-text':
      // page.evaluate, run by a MutationObserver installed before the app renders,
      // so it still fires when the card list is drawn client-side.
      await page.addInitScript(() => {
        const rewrite = () => {
          const price = document.querySelector('[data-testid="product-card-price"]');
          if (price && price.textContent !== '999.00 EGP') price.textContent = '999.00 EGP';
        };
        new MutationObserver(rewrite).observe(document.documentElement, { childList: true, subtree: true });
        document.addEventListener('DOMContentLoaded', rewrite);
      });
      break;

    case 'wrong-cart-total':
      await page.route('**/cart', async (route) => {
        const response = await route.fetch();
        const body = (await response.text()).replace('250.00 EGP', '999.00 EGP');
        await route.fulfill({ status: response.status(), contentType: 'text/html', body });
      });
      break;

    case 'missing-card':
      // page.route: the search result shows the same product twice.
      await page.route('**/search*', async (route) => {
        const response = await route.fetch();
        const html = await response.text();
        const firstCard = html.match(/<li class="card"[\s\S]*?<\/li>/);
        const body = firstCard ? html.replace(firstCard[0], firstCard[0] + firstCard[0]) : html;
        await route.fulfill({ status: response.status(), contentType: 'text/html', body });
      });
      break;
  }
}
