import { SYNTHETIC_ACCOUNTS } from './synthetic-accounts';

/**
 * Accounts come from the environment first (SHOP_CUSTOMER_EMAIL / SHOP_CUSTOMER_PASSWORD and the
 * SHOP_SECOND_* pair), falling back to the published synthetic accounts in synthetic-accounts.ts so the
 * suite runs on a fresh checkout without any setup.
 */
export const ACCOUNTS = {
  customer: {
    email: process.env.SHOP_CUSTOMER_EMAIL ?? SYNTHETIC_ACCOUNTS.customer.email,
    password: process.env.SHOP_CUSTOMER_PASSWORD ?? SYNTHETIC_ACCOUNTS.customer.password,
    name: SYNTHETIC_ACCOUNTS.customer.name,
  },
  secondCustomer: {
    email: process.env.SHOP_SECOND_EMAIL ?? SYNTHETIC_ACCOUNTS.secondCustomer.email,
    password: process.env.SHOP_SECOND_PASSWORD ?? SYNTHETIC_ACCOUNTS.secondCustomer.password,
    name: SYNTHETIC_ACCOUNTS.secondCustomer.name,
  },
};
