# Flakiness log

| Date | Observation | Cause | Action |
|---|---|---|---|
| 2026-12-22 | `getByLabel('Password')` timed out for 30s in the setup project | the shop labels the password field with a `<span>`, not a `<label for>` (DEF-A11Y-01) | login page object uses `input[type="password"]`; recorded in test-plan.md |
| 2026-12-22 | the cart fixture left a line behind after a failing test | teardown was inside the test body | moved cleanup into the `cartWithMouse` fixture after `await use(...)` |
| 2026-12-22 | the first defect-lab run failed 4 cart tests instead of 1 | the injected cart route also intercepted the fixture's own cart visit | accepted and documented in defect-detection-report.md; the defect is page-wide by design |

No retries are used locally (`retries: 0`); CI gets 2 retries and keeps a trace on the first retry.
