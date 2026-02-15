import type { Page, Locator } from '@playwright/test';

/**
 * BasePage
 * --------
 * Common wrappers and helpers shared by all page objects.
 */
export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a path relative to the configured baseURL.
   * Example: await basePage.goto('/');
   */
  async goto(path: string): Promise<void> {
    await this.page.goto(path);
  }

  /**
   * Returns a locator with a clear semantic name.
   */
  protected $(selector: string): Locator {
    return this.page.locator(selector);
  }

  /**
   * Wait for a URL that matches the given substring.
   */
  async waitForUrlContains(fragment: string): Promise<void> {
    await this.page.waitForURL((url) => url.toString().includes(fragment));
  }
}

