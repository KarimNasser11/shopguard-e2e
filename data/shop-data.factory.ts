import { faker } from '@faker-js/faker';

export type CouponCode = {
  code: string;
  note: string;
};

/**
 * Builds a coupon code that cannot exist in the shop: a unique, clearly synthetic
 * string. Defaults are complete; any field can be overridden per test.
 */
export function buildCouponCode(overrides: Partial<CouponCode> = {}): CouponCode {
  return {
    code: `QA-${faker.string.alphanumeric({ length: 8, casing: 'upper' })}`,
    note: faker.lorem.words(3),
    ...overrides,
  };
}

export type SearchTerm = { term: string };

/**
 * Builds a search term that cannot match a product in the shop: a unique synthetic string.
 * Defaults are complete; the term can be overridden per test.
 */
export function buildSearchTerm(overrides: Partial<SearchTerm> = {}): SearchTerm {
  return {
    term: `zz-${faker.string.alphanumeric({ length: 10, casing: 'lower' })}`,
    ...overrides,
  };
}
