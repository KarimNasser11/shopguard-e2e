# Defect detection report

Each row is a real run against the practice shop (build 1.4.3) on 2026-12-28, after the review rework.
With `DEFECT` unset the whole suite is green (25 tests, 25 passed).

| Defect | Kind / injection | Command | Test that caught it | Result |
|---|---|---|---|---|
| wrong-price | response rewrite, `page.route` + `route.fetch()`, `250.00 EGP` → `260.00 EGP` | `DEFECT=wrong-price npx playwright test --grep ES-05` | ES-05 the card shows the product price | **1 failed**, 2 setup passed |
| hidden-layout | CSS injection, `page.addStyleTag` hiding `main` | `DEFECT=hidden-layout npx playwright test --grep ES-01` | ES-01 a search by name returns exactly the matching card | **1 failed**, 2 setup passed |
| wrong-cart-total | response rewrite, `page.route` on the cart payload | `DEFECT=wrong-cart-total npx playwright test --grep ES-10` | ES-10 raising the quantity updates the line total and the subtotal | **1 failed**, 2 setup passed |
| wrong-cart-empty | response rewrite, `page.route` replacing "Your cart is empty." | `DEFECT=wrong-cart-empty npx playwright test --grep ES-11` | ES-11 removing the line empties the cart and resets the badge | **1 failed**, 2 setup passed |
| missing-card | response rewrite, `page.route` duplicating the first product card | `DEFECT=missing-card npx playwright test --grep ES-01` | ES-01 a search by name returns exactly the matching card | **1 failed**, 2 setup passed |
| blocked-search | request abort, `page.route(...).abort('failed')` | `DEFECT=blocked-search npx playwright test --grep ES-22` | ES-22 a failing product request shows the error status and no cards | **1 failed**, 2 setup passed |

Three injection techniques: response rewriting through `page.route`, CSS injection through `page.addStyleTag`, and
request abort through `page.route`. Every one of the six is caught, and each is caught by the assertion written
for that behaviour - the suite is not green because its assertions are weak.

The defect lab is wired as an automatic fixture (`defectLab` in `fixtures/index.ts`), not as a module-level
`test.beforeEach`: it attaches to every test in the run only when `DEFECT` is set, and it does nothing otherwise.

## Honest notes

- The failures above are deliberate. `DEFECT` unset is the normal run, and that run is green.
- The lab injects one defect at a time; it proves detection, not coverage of every possible defect.
