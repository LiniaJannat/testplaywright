import type { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Example HomePage
 * ----------------
 * Adapt selectors to match your actual Medicare web client UI.
 */
export class HomePage extends BasePage {
  readonly appTitle: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);

    // Example selectors (replace with real ones for your app)
    this.appTitle = this.$('h1');
    this.loginButton = this.$('text=Login');
  }

  async open(): Promise<void> {
    await this.goto('/');
  }

  async clickLogin(): Promise<void> {
    await this.loginButton.click();
  }
}

