import { test as base, expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { ProductsPage } from '../pages/products.page';
import { ProductDetailPage } from '../pages/product-detail.page';
import { CartPage } from '../pages/cart.page';
import { AccountPage } from '../pages/account.page';
import { NavBar } from '../components/nav-bar';
import { activeDefect, injectDefect } from '../defects/lab';

type Fixtures = {
  loginPage: LoginPage;
  productsPage: ProductsPage;
  productDetailPage: ProductDetailPage;
  cartPage: CartPage;
  accountPage: AccountPage;
  navBar: NavBar;
  /** A second logged-in customer in its own browser context, closed after the test. */
  secondCustomerPage: Page;
  /** A cart that already holds the Wireless Mouse, emptied again after the test, pass or fail. */
  cartWithMouse: { cartPage: CartPage; productName: string };
  /** Automatic: when DEFECT is set, that one named defect is injected into every page of the run. */
  defectLab: void;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },
  productDetailPage: async ({ page }, use) => {
    await use(new ProductDetailPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  accountPage: async ({ page }, use) => {
    await use(new AccountPage(page));
  },
  navBar: async ({ page }, use) => {
    await use(new NavBar(page));
  },

  secondCustomerPage: async ({ browser }, use) => {
    const context = await browser.newContext({ storageState: 'playwright/.auth/second.json' });
    const page = await context.newPage();
    try {
      await use(page);
    } finally {
      await context.close();
    }
  },

  cartWithMouse: async ({ productsPage, cartPage }, use) => {
    const productName = 'Wireless Mouse';
    await productsPage.search(productName);
    await productsPage.card(productName).add();
    await expect(cartPage.badge).toHaveText('1');
    try {
      await use({ cartPage, productName });
    } finally {
      // Runs pass or fail. clear() is unconditional and never swallows a failure.
      await cartPage.clear();
    }
  },

  defectLab: [
    async ({ page }, use) => {
      const defect = activeDefect();
      if (defect) await injectDefect(page, defect);
      await use();
    },
    { auto: true },
  ],
});

export { expect };
