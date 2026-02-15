import type { Page } from '@playwright/test';

/**
 * Generic test utilities that are not tied to a specific page.
 */

export async function waitForNetworkIdle(page: Page, idleTimeMs = 1000): Promise<void> {
  let timeout: NodeJS.Timeout | undefined;

  await new Promise<void>((resolve) => {
    const resetTimer = () => {
      if (timeout) clearTimeout(timeout);
      timeout = setTimeout(() => {
        page.removeListener('request', resetTimer);
        page.removeListener('requestfinished', resetTimer);
        page.removeListener('requestfailed', resetTimer);
        resolve();
      }, idleTimeMs);
    };

    page.on('request', resetTimer);
    page.on('requestfinished', resetTimer);
    page.on('requestfailed', resetTimer);

    resetTimer();
  });
}

