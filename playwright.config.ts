import { defineConfig, devices } from '@playwright/test';

// Base URL host for the Medicare web client under test.
// You can override this via the BASE_URL environment variable.
// The app context path (/medicare-web-client-v2) is added in page objects.
export const baseUrl =
  process.env.BASE_URL || 'http://115.127.218.89:8787';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: {
    timeout: 5_000,
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [['list']],
  use: {
    // All tests will use this as the base URL host.
    // Example final login URL (see LoginPage.open):
    //   `${baseUrl}/medicare-web-client-v2/#/login`
    baseURL: baseUrl,
    headless: false, // run in headed mode by default
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    viewport: { width: 1280, height: 720 },
    actionTimeout: 10_000,
    navigationTimeout: 20_000,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    
  ],
});

