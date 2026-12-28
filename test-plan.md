# Test plan - ShopGuard E2E regression suite

Target: the AMIT demo e-shop build 1.4.3. `TEST_ENV` selects the environment and defaults to `local`
(`http://localhost:3000`, the brief's docker compose stack). `TEST_ENV=practice` points the same suite at
`https://shop.practice.amit-learning.com`. Any other value stops the run with `Unknown TEST_ENV`.

## Roles and accounts

| Role | Who | Where it comes from | What it may do |
|---|---|---|---|
| Guest | no session | `login.spec.ts` runs with an empty storage state | search, product pages, cart, login; `/account` redirects to `/login` |
| Customer | `qa.buyer01@example.com` | the account issued for this practice build; `SHOP_CUSTOMER_EMAIL` / `SHOP_CUSTOMER_PASSWORD` override it | everything a customer may do; `/admin` is denied |
| Second customer | `tester01@example.com` | same, `SHOP_SECOND_EMAIL` / `SHOP_SECOND_PASSWORD` | the same, in its own session, and it must never see the first customer's data |

The shop's own README lists a different demo set (`student@amit.test` / `Passw0rd!`, `student@example.com` /
`Student123!`, `buyer@amit.test`, and an `admin@amit.test` administrator). On this hosted build those accounts are
rejected - `POST /login` with `student@amit.test` answers **401** - and the page reports
`window.SHOP.features.admin = false`, so the build has no administrator area at all. That is why the two
accounts above are used, why the admin role is recorded as not testable here rather than faked, and why the
"forbidden action" for a customer is a real denial (`/admin` → 404 page) instead of an invented permission error.

## Acceptance criteria, priorities and mapping

Priority: **P1** = a break stops the purchase journey, **P2** = a break degrades it. `@smoke` marks the P1 subset
that runs on every push. Every criterion has a stable id (`ES-nn`) that the test titles carry, so the mapping is
mechanical.

| ID | Acceptance criterion | Role | Priority | Smoke | Test | Automated |
|---|---|---|---|---|---|---|
| ES-01 | A search by product name returns exactly the matching card, with its name and price | customer | P1 | yes | `search.spec.ts` ES-01 | yes |
| ES-02 | A search with no match shows "No products found" and zero cards | customer | P2 | no | `search.spec.ts` ES-02 | yes |
| ES-03 | Search is case-insensitive and every card matches the term | customer | P2 | no | `search.spec.ts` ES-03 | yes |
| ES-04 | The products page lists at least four products | customer | P1 | yes | `search.spec.ts` ES-04 | yes |
| ES-05 | A product card shows its price | customer | P2 | no | `product.spec.ts` ES-05 | yes |
| ES-06 | Opening a card shows the product page with its price, stock status and Add to cart | customer | P1 | yes | `product.spec.ts` ES-06 | yes |
| ES-07 | An out-of-stock product says "Out of stock" on its card | customer | P2 | no | `product.spec.ts` ES-07 | yes |
| ES-08 | Adding a product updates the cart badge and creates the line | customer | P1 | yes | `cart.spec.ts` ES-08 | yes |
| ES-09 | The cart lists the line, its line total and the subtotal | customer | P2 | no | `cart.spec.ts` ES-09 | yes |
| ES-10 | Raising the quantity to 2 updates the line total and the subtotal | customer | P2 | no | `cart.spec.ts` ES-10 | yes |
| ES-11 | Removing the only line empties the cart and resets the badge | customer | P2 | no | `cart.spec.ts` ES-11 | yes |
| ES-12 | An unknown coupon code is rejected: message shown, nothing applied, money unchanged | customer | P2 | no | `cart.spec.ts` ES-12 | yes |
| ES-13 | A wrong password shows "Invalid email or password" and keeps the user on the login page | guest | P1 | yes | `login.spec.ts` ES-13 | yes |
| ES-14 | A guest opening `/account` is sent to the login page | guest | P2 | no | `login.spec.ts` ES-14 | yes |
| ES-15 | A valid login lands on that customer's account page with their own email | guest | P2 | no | `login.spec.ts` ES-15 | yes |
| ES-16 | The account page greets the signed-in customer by name and shows their email | customer | P1 | yes | `account.spec.ts` ES-16 | yes |
| ES-17 | My orders opens the orders table with at least one row | customer | P2 | no | `account.spec.ts` ES-17 | yes |
| ES-18 | The second customer sees their own account and never the first customer's data | second customer | P1 | yes | `roles.spec.ts` ES-18 | yes |
| ES-19 | A customer opening `/admin` directly is denied with the shop's real 404 | customer | P2 | no | `roles.spec.ts` ES-19 | yes |
| ES-19b | The same denial holds for the second customer, driven by `test.use` role switching | second customer | P2 | no | `roles.spec.ts` ES-19b | yes |
| ES-20 | No customer sees an admin link in the navigation | customer | P2 | no | `roles.spec.ts` ES-20 | yes |
| ES-21 | An empty product API response shows the empty state and no cards | customer | P2 | no | `mocks.spec.ts` ES-21 | yes |
| ES-22 | A failing product API shows the shop's error status and no cards | customer | P2 | no | `mocks.spec.ts` ES-22 | yes |

Totals: 23 criteria rows (ES-19 and ES-19b are the same criterion at two roles), 23 automated tests plus the
setup project, 7 of them `@smoke`.

## Not automated, and why

| Area | Why it is not automated here |
|---|---|
| Administrator dashboard (`/admin` orders, mark paid/shipped/cancel) | This build reports `features.admin = false` and answers 404 to `/admin` for every account, so there is nothing to test. The customer-side denial is automated instead (ES-19, ES-19b). |
| Checkout and order confirmation (`/checkout`, `#1001`, order status) | Places real orders in the shared practice environment; the brief scopes this suite to the catalogue, cart and account journeys. |
| The 400.00 EGP free-shipping threshold | Not in the brief's criteria; the shipping line is asserted indirectly through the order total in ES-12. |
| Payment sandbox states | Out of scope for a UI regression suite on a shared practice build. |
| Accessibility of the login form | A real defect exists (the password field has no accessible name) and is recorded as DEF-A11Y-01; it is not asserted here because this suite's brief is functional regression, and the locator that works around it is documented in `pages/login.page.ts`. |

## Environment, data and cleanup

- Two environments only (`local`, `practice`); an unknown name throws before a browser opens.
- Accounts come from the environment with the synthetic defaults above; no personal account is used.
- Test data is built, never typed by hand: `buildCouponCode()` and `buildSearchTerm()` produce values that cannot
  collide with shop data, with `Partial` overrides per test.
- `cartWithMouse` leaves the cart empty after every test, pass or fail: teardown calls `CartPage.clear()`, which
  removes lines until none are left and lets a failure surface instead of swallowing it.
- Mocked states intercept the API the page really calls (`/api/products?q=`), not an invented HTML page, so the
  page renders the mocked data through its own code.
- The defect lab (`DEFECT=<name>`) injects one named fault per run through a fixture, so the suite's important
  assertions are shown failing rather than assumed to work; `defect-detection-report.md` holds the results.
