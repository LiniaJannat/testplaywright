import type { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { LOGIN_PATH } from '../utils/app-urls';

/**
 * LoginPage
 * ---------
 * Encapsulates the login form interactions for the Medicare web client.
 *
 * Resulting login URL (with current config):
 *   http://115.127.218.89:8787/medicare-web-client-v2/#/login
 */
export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;
  readonly welcomeHeading: Locator;

  constructor(page: Page) {
    super(page);

    this.usernameInput = this.page.getByRole('textbox', { name: 'Username' });
    this.passwordInput = this.page.getByRole('textbox', { name: 'Password' });
    this.signInButton = this.page.getByRole('button', { name: 'Sign in   ' });
    this.welcomeHeading = this.page.getByRole('heading', { name: 'Welcome to Medicare' });
  }

  /**
   * Navigate to the login route using the shared LOGIN_PATH.
   */
  async open(): Promise<void> {
    await this.goto(LOGIN_PATH);
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.click();
    await this.usernameInput.fill(username);

    await this.passwordInput.click();
    await this.passwordInput.fill(password);

    await this.signInButton.click();
  }
}

