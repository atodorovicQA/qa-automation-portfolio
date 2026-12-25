import { defineConfig, devices } from '@playwright/test';

const STORAGE_STATE = '.auth/standard-user.json';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'https://www.saucedemo.com',
    // SauceDemo uses data-test attributes, so getByTestId() maps to them
    testIdAttribute: 'data-test',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    // 1. Logs in once and saves the session for the UI projects
    { name: 'setup', testMatch: /.*\.setup\.ts/ },

    // 2. UI tests in two browsers, starting already logged in
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], storageState: STORAGE_STATE },
      dependencies: ['setup'],
      testIgnore: /tests[\\/]api[\\/]/,
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], storageState: STORAGE_STATE },
      dependencies: ['setup'],
      testIgnore: /tests[\\/]api[\\/]/,
    },

    // 3. API tests: no browser needed
    {
      name: 'api',
      testMatch: /tests[\\/]api[\\/].*\.spec\.ts/,
      use: { baseURL: 'https://restful-booker.herokuapp.com' },
    },
  ],
});
