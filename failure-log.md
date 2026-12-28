# Failure log - three planted failures, each on its own pull request

One row per failure, then the five questions for each. The run and pull-request links are filled in from the
actual runs.

| # | Run / pull request | Failing step | Key error line (verbatim) | Classification | Next action |
|---|---|---|---|---|---|
| 1 | <PR 1 URL> | `ui` - Playwright UI regression, test `ES-05 the card shows the product price` | `<verbatim line>` | product defect | draft bug report, below |
| 2 | <PR 2 URL> | `ui` - Playwright UI regression, test `ES-01 a search by name returns exactly the matching card` | `<verbatim line>` | test defect | fix the locator on the branch, re-run, confirm green |
| 3 | <PR 3 URL> | `api` - API smoke, and `ui` - Playwright UI regression | `<verbatim line>` | environment problem | restore `BASE_URL`, re-run, confirm green |

## Failure 1 - product defect

1. **Which step stopped:** `ui`, on the price assertion in `ES-05 the card shows the product price`.
2. **What the full error says:** the assertion expected `250.00 EGP` and received `260.00 EGP`; the trace shows
   the search response carrying the wrong price, so the card renders it.
3. **What changed since the last green run:** nothing in the tests - the run injects the repository's own
   `wrong-price` defect, which rewrites the price in the search response.
4. **What the pattern is:** every test that reads the Wireless Mouse price fails, and nothing else does; the
   failure is data, not timing, and it is stable across repeats.
5. **What the trace shows against the requirement:** the requirement is that a product card shows the product's
   price; the trace shows the page correctly rendering the price the API returned, so the defect is in the
   application's data, not in the page.

**Draft bug report**

- **Title:** Wireless Mouse price is 260.00 EGP on the product card, specification says 250.00 EGP
- **Expected:** the Wireless Mouse card shows `250.00 EGP` (the catalogue price).
- **Actual:** the card shows `260.00 EGP`.
- **Requirement broken:** a product card shows that product's price - the price on the card must be the price the
  catalogue holds.
- **Run link:** <PR 1 URL>

## Failure 2 - test defect

1. **Which step stopped:** `ui`, on `ES-01 a search by name returns exactly the matching card`.
2. **What the full error says:** the locator matched more than one element, so the strict-mode assertion failed
   before any product assertion ran.
3. **What changed since the last green run:** one locator in `tests/search.spec.ts`; the application was not
   touched.
4. **What the pattern is:** only that one test fails, the API job is green, and the failure is a locator error,
   not an expectation about data.
5. **What the trace shows against the requirement:** the page is correct; the test is looking at it through an
   ambiguous locator, so the defect is in the test.

## Failure 3 - environment problem

1. **Which step stopped:** `api` first, then `ui`.
2. **What the full error says:** `fetch failed` against the configured `BASE_URL`, and the browser tests report
   `net::ERR_CONNECTION_REFUSED` for every page.
3. **What changed since the last green run:** a README-only commit and the repository variable `BASE_URL` pointed
   at an address nothing listens on.
4. **What the pattern is:** every test in every job fails at once, including tests that passed a minute earlier,
   and the failures are connection errors rather than assertions.
5. **What the trace shows against the requirement:** the tests never reached the application, so nothing about
   the requirement can be concluded - which is exactly why an all-at-once connection failure is classified as
   environment, not as a product defect.

**Fix and prove:** restore `BASE_URL`, re-run the same pull request, and confirm `quality-gate` is green.
