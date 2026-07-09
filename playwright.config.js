// @ts-check
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,
  expect: {
    timeout: 5000,
  },

  // Run tests in files in parallel
  fullyParallel: true,

  // Fail the build on CI if you accidentally left test.only in the source code
  forbidOnly: !!process.env.CI,

  // Retry on CI only
  retries: process.env.CI ? 2 : 0,

  // Limit parallel workers on CI, use default locally
  workers: process.env.CI ? 2 : undefined,

  // Reporters: HTML report + list output in terminal + JUnit for CI dashboards
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html-report', open: 'never' }],
    ['junit', { outputFile: 'reports/junit-results.xml' }],
  ],

  use: {
    baseURL: 'https://www.saucedemo.com',

    // Collect trace on first retry for easier debugging
    trace: 'on-first-retry',

    // Screenshot only when a test fails
    screenshot: 'only-on-failure',

    // Record video only when a test fails
    video: 'retain-on-failure',

    actionTimeout: 10 * 1000,
    navigationTimeout: 15 * 1000,
  },

  // Where Playwright stores test artifacts (screenshots, traces, videos)
  outputDir: 'test-results/',

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'edge',
      use: { ...devices['Desktop Edge'], channel: 'msedge' },
    },
  ],
});
