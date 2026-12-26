import { defineConfig, devices } from '@playwright/test';

const STORAGE_STATE = '.auth/standard-user.json';
const API_TESTS = /tests[\\/]api[\\/]/;
const VISUAL_TESTS = /tests[\\/]visual[\\/]/;
const CERTIFICATE_TESTS = /tests[\\/]certificates[\\/]/;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  // In CI every shard writes a blob report; a later job merges them into one HTML report
  reporter: process.env.CI ? [['list'], ['blob']] : [['list'], ['html', { open: 'never' }]],

  // Visual baselines are created on Linux in CI, so the file name has no OS suffix
  snapshotPathTemplate: '{testDir}/__screenshots__/{testFilePath}/{arg}{ext}',
  expect: {
    toHaveScreenshot: { maxDiffPixelRatio: 0.01, animations: 'disabled' },
  },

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

    // 2. Desktop UI tests in all three browser engines, starting already logged in
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], storageState: STORAGE_STATE },
      dependencies: ['setup'],
      testIgnore: [API_TESTS, VISUAL_TESTS, CERTIFICATE_TESTS],
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], storageState: STORAGE_STATE },
      dependencies: ['setup'],
      testIgnore: [API_TESTS, VISUAL_TESTS, CERTIFICATE_TESTS],
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'], storageState: STORAGE_STATE },
      dependencies: ['setup'],
      testIgnore: [API_TESTS, VISUAL_TESTS, CERTIFICATE_TESTS],
    },

    // 3. Mobile emulation: the @smoke set on an Android and an iPhone viewport
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 7'], storageState: STORAGE_STATE },
      dependencies: ['setup'],
      testIgnore: [API_TESTS, VISUAL_TESTS, CERTIFICATE_TESTS],
      grep: /@smoke/,
    },
    {
      name: 'mobile-safari',
      use: { ...devices['iPhone 14'], storageState: STORAGE_STATE },
      dependencies: ['setup'],
      testIgnore: [API_TESTS, VISUAL_TESTS, CERTIFICATE_TESTS],
      grep: /@smoke/,
    },

    // 4. API tests: no browser needed
    {
      name: 'api',
      testMatch: /tests[\\/]api[\\/].*\.spec\.ts/,
      use: { baseURL: 'https://restful-booker.herokuapp.com' },
    },

    // 5. Client certificate authentication against client.badssl.com (Chromium only)
    {
      name: 'certificates',
      testMatch: /tests[\\/]certificates[\\/].*\.spec\.ts/,
      use: { ...devices['Desktop Chrome'] },
    },

    // 6. Visual regression: runs only in CI on Linux, where the baselines were created
    ...(process.env.CI && process.platform === 'linux'
      ? [
          {
            name: 'visual',
            testMatch: /tests[\\/]visual[\\/].*\.spec\.ts/,
            use: { ...devices['Desktop Chrome'], storageState: STORAGE_STATE },
            dependencies: ['setup'],
          },
        ]
      : []),
  ],
});
