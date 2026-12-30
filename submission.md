# Assignment 11 - CI workflow on the ShopGuard repository, with three planted failures diagnosed

## The repository

`ShopGuard E2E Regression Suite` - my Course 3, Topic 8 project. Playwright + TypeScript, page objects,
component objects, fixtures, a data factory, mocked API states, an automatic defect lab and two roles.

- Repository: https://github.com/KarimNasser11/shopguard-e2e
- Workflow file: `.github/workflows/ci.yml`
- Playwright report (GitHub Pages, published from main): https://karimnasser11.github.io/shopguard-e2e/

## What the pipeline does

One workflow, `Continuous testing`, on every pull request into `main` and every push to `main`:

| Job | What it runs | Why it exists |
|---|---|---|
| `api` | `tests/api-smoke.mjs` - the product API answers, returns at least four products, and the Wireless Mouse is still 250 EGP | fails in seconds when the API is broken, before a browser starts |
| `ui` | `npx playwright test` - the setup project, then the regression and smoke projects | the real regression suite |
| `quality-gate` | needs `api` and `ui`, and fails unless both succeeded | the single required check for branch protection |
| `pages` | deploys the Playwright report to GitHub Pages, from `main` only | the lead can read a red build without opening the runner log |

Settings that make it a gate, not a notification:

- Branch protection on `main`: `quality-gate` is a required status check, and a branch must be up to date before
  merging.
- The shop address comes from the repository variable `BASE_URL`, so the same workflow can be pointed anywhere
  without a code change. If it is unset the hosted practice shop is used.
- No credential is in any file: the accounts arrive as the variables `SHOP_CUSTOMER_EMAIL` / `SHOP_SECOND_EMAIL`
  and the secrets `SHOP_CUSTOMER_PASSWORD` / `SHOP_SECOND_PASSWORD`. The synthetic practice accounts are not
  secrets in practice, but keeping them out of the repository is the habit the brief asks for.

## The three planted failures

Each on its own branch, its own pull request, unmerged. `failure-log.md` has the table and the five questions per
failure.

| # | Branch | Class | What was planted |
|---|---|---|---|
| 1 | `fail/product-defect` | product defect | the run injects the repository's own `wrong-price` defect, so the application returns 260.00 EGP where the requirement says 250.00 EGP; no test was touched |
| 2 | `fail/test-defect` | test defect | one locator in `tests/search.spec.ts` was changed to an ambiguous one; the application was not touched |
| 3 | `fail/environment` | environment problem | a README-only commit, then `BASE_URL` was set to an address nothing listens on and the checks re-run |

The application under test is the shared AMIT practice shop, which I must not modify, so the product defect is
injected through the repository's own defect lab (`defects/lab.ts`, `DEFECT=wrong-price`). That is stated here
rather than hidden: the red build is real, the product behaviour really is wrong during the run, and the tests
really do catch it, but the defect is injected by the repository rather than shipped in the application.
