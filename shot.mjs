import { chromium } from '@playwright/test';
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 1400, height: 950 } });
await p.goto('file:///downloads/amit/shopguard/proj/playwright-report/index.html');
await p.waitForTimeout(2500);
await p.screenshot({ path: 'docs/evidence/report-passed.png' });
await b.close();
