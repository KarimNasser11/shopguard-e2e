import { defineConfig, devices } from '@playwright/test';

/**
 * TEST_ENV selects the target. The brief's default is the local docker shop; this
 * build targets the hosted practice instance, so 'practice' is the default here and
 * 'local' is kept for a machine that has the docker compose stack.
 */
const ENVIRONMENTS: Record<string, { baseURL: string }> = {
  local: { baseURL: 'http://localhost:3000' },
  practice: { baseURL: 'https://shop.practice.amit-learning.com' },
};

// CI passes BASE_URL (a repository variable); it wins over TEST_ENV so the same workflow can be pointed at any
// address without editing the repository. With neither set, the brief's local default applies.
const envName = process.env.TEST_ENV ?? 'local';
const environment = process.env.BASE_URL
  ? { baseURL: process.env.BASE_URL }
  : ENVIRONMENTS[envName];
if (!environment) {
  throw new Error(
    `Unknown TEST_ENV "${envName}". Use one of: ${Object.keys(ENVIRONMENTS).join(', ')}.`,
  );
}

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: environment.baseURL,
    channel: 'chrome',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'setup', testMatch: /.*\.setup\.ts/ },
    {
      name: 'regression',
      grep: /@regression/,
      use: { ...devices['Desktop Chrome'], storageState: 'playwright/.auth/customer.json' },
      dependencies: ['setup'],
    },
    {
      name: 'smoke',
      grep: /@smoke/,
      use: { ...devices['Desktop Chrome'], storageState: 'playwright/.auth/customer.json' },
      dependencies: ['setup'],
    },
  ],
});
