import { test, expect } from '../fixtures/test-fixtures';
import { validUserSQA6 } from '../utils/login-data/valid-user-SQA6';

test.describe('Login flow', () => {
  test('valid SQA6 user can sign in and see welcome heading', async ({ loginPage }) => {
    await loginPage.open();

    await loginPage.login(validUserSQA6.username, validUserSQA6.password);

    await expect(loginPage.welcomeHeading).toBeVisible();
  });
});

