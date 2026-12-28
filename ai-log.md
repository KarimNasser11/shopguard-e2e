# AI log

- **What was asked:** an AI assistant drafted the page objects, the component objects, the fixtures and the
  first version of the specs from the shop's page structure and the acceptance criteria in test-plan.md.
- **What was checked by running:** every locator. The AI's first password locator was `getByLabel('Password')`,
  which resolves to zero elements on this shop (DEF-A11Y-01); it was replaced and the reason is documented.
  Its cart fixture cleaned up inside the test body, so a failing test left data behind; the cleanup moved
  into fixture teardown.
- **What was rejected:** a `waitForTimeout(1000)` after Add to cart (replaced with a web-first assertion on
  the badge), and a `page.locator('.card').nth(2)` product picker (replaced with a card filtered by name).
- **Secrets:** no password, token or customer data was put into a prompt; the shop accounts come from the
  course material and live only in `data/accounts.ts`.

## After the review (2026-12-28)

The review asked for ids and mapping in the plan, stronger assertions, real roles from the app's own
documentation, environment-driven accounts, a factory used across tests, cleanup that cannot swallow a failure,
root-scoped component locators, mocks that follow the app's real request, and the defect lab as a fixture.

What changed, and what I decided myself rather than took from the draft: the plan is now a table of ES ids with
role, priority, smoke mark, mapped test and an explicit "not automated" list; AC-S1-style criteria are asserted
on the result list rather than one product; the coupon test asserts the message, the hidden applied-coupon
region, the discount line and the totals instead of an empty string; the mocks intercept `/api/products?q=` - the
request the page really makes - instead of an invented HTML document; accounts come from the environment with
published synthetic defaults; `buildSearchTerm()` joins `buildCouponCode()` so the factory is used by four tests;
`CartPage.clear()` replaced the `if` + `.catch(() => {})` teardown; and the defect lab became an automatic
fixture. The shop's README accounts were tried first and rejected by this build with a 401, which is why the
issued accounts are used and the admin role is recorded as not testable instead of faked.
