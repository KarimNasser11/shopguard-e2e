# ShopGuard E2E regression suite

Playwright + TypeScript regression framework for the AMIT demo e-shop, with two roles, page objects,
component objects, custom fixtures, a Faker factory, mocked network states and a defect lab.

## Run

```bash
npm install
npx playwright test                        # setup project, then regression + smoke
npx playwright test --project=smoke        # the seven @smoke tests only
npx playwright show-report
TEST_ENV=practice npx playwright test      # the hosted shop (used for the run in evidence/)
DEFECT=wrong-price npx playwright test --grep ES-05   # defect lab: prove an assertion can fail
```

`TEST_ENV` defaults to `local` (`http://localhost:3000`, the brief's docker compose stack) and `practice`
points the same suite at `https://shop.practice.amit-learning.com`. An unknown value stops the run before a
browser opens. The run recorded in `evidence/` used `TEST_ENV=practice`, because this machine has no docker.

Accounts come from `SHOP_CUSTOMER_EMAIL` / `SHOP_CUSTOMER_PASSWORD` and `SHOP_SECOND_EMAIL` /
`SHOP_SECOND_PASSWORD`; without them the published synthetic accounts in `data/synthetic-accounts.ts` are used,
so a fresh checkout runs with no setup. `test-plan.md` explains why those accounts and not the shop README's
demo set, with the 401 that settled it.

## Layout

```
playwright.config.ts     TEST_ENV switch (default local), setup/regression/smoke projects, reporters
test-plan.md             23 acceptance criteria with ES ids, priorities, smoke marks and test mapping,
                         plus what is deliberately not automated and why
defect-detection-report.md  6 injected defects, 3 techniques, the test that caught each one
flakiness-log.md         what was flaky and what changed
ai-log.md                what the AI drafted, what was checked, what was rejected
pages/                   LoginPage, ProductsPage, ProductDetailPage, CartPage, AccountPage
components/              ProductCard, CartLine, NavBar (every locator scoped to its root)
fixtures/index.ts        page objects, second-role context, cart fixture with unconditional teardown,
                         and the defect lab as an automatic fixture
data/                    accounts.ts (env first), synthetic-accounts.ts, shop-data.factory.ts
defects/lab.ts           the defect lab (DEFECT=<name>)
tests/                   auth.setup, search, product, cart, login, account, roles, mocks
evidence/                full-run.txt, cleanup-proof.txt
```

## Counts

25 tests: 23 acceptance tests (7 @smoke, 16 @regression) plus the 2 setup logins. 5 page objects, 3 component
objects, 6 fixtures, 2 data builders.

## Accounts

`qa.buyer01@example.com` (primary customer) and `tester01@example.com` (second customer), overridable through
`SHOP_CUSTOMER_*` and `SHOP_SECOND_*`. They are the synthetic accounts issued for this practice build: the demo
accounts printed in the shop's own README are rejected by this build (`POST /login` answers 401) and its
`features.admin` flag is false, both verified and recorded in `test-plan.md`. No real customer data is used.

## Accounts

`qa.buyer01@example.com` (primary customer) and `tester01@example.com` (second customer) - the synthetic
practice accounts from the course material. No real customer data is used anywhere.

## Pipeline

The workflow runs on every pull request and on `main`.
