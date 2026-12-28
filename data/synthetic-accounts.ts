/**
 * The accounts this suite signs in with.
 *
 * Source: the course issued these two synthetic customers for the practice shop build 1.4.3. The shop's own
 * README (apps/eshop/README.md) lists different demo accounts (student@amit.test / Passw0rd! and friends); on
 * this hosted build those are rejected - POST /login with student@amit.test returns 401 - and the build also
 * reports features.admin=false, so there is no administrator role here at all. Both facts are recorded in
 * test-plan.md under "Roles and accounts".
 *
 * These are not secrets: they are published synthetic test accounts with no personal data. Environment variables
 * still win, so a different build can be pointed at without editing code.
 */
export const SYNTHETIC_ACCOUNTS = {
  customer: { email: 'qa.buyer01@example.com', password: 'QaBuyer01!', name: 'QA Buyer 01' },
  secondCustomer: { email: 'tester01@example.com', password: 'Tester01!', name: 'Tester 01' },
} as const;

export type Account = { email: string; password: string; name: string };
