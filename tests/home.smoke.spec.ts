import { test, expect } from '../fixtures/test-fixtures';
import { waitForNetworkIdle } from '../utils/test-helpers';

test.describe('Home page UI smoke', () => {
  test('should load home page and show title', async ({ page, homePage }) => {
    await homePage.open();

    // Optional: wait for client-side activity to settle before assertions
    await waitForNetworkIdle(page);

    await expect(homePage.appTitle).toBeVisible();
  });
});

