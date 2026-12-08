import { Dialog, expect, Locator, Page, TestInfo } from '@playwright/test';

/**
 * Shared actions every page object inherits.
 */
export class BasePage {
  constructor(protected readonly page: Page) {}

  async goToUrl(path = '/'): Promise<void> {
    await this.page.goto(path);
  }

  async clickElement(locator: Locator): Promise<void> {
    await locator.click();
  }

  async enterText(locator: Locator, text: string): Promise<void> {
    await locator.fill(text);
  }

  async verifyElementVisible(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
  }

  async getElementText(locator: Locator): Promise<string> {
    return (await locator.innerText()).trim();
  }

  /**
   * The site uses window.alert / window.confirm pop-ups. Playwright dismisses them by default,
   * which would CANCEL a confirm. This accepts the next `count` pop-ups raised by `action`
   * and returns their messages so the test can check them.
   */
  async acceptDialogs(action: () => Promise<void>, count = 1): Promise<string[]> {
    const messages: string[] = [];
    const handler = async (dialog: Dialog) => {
      messages.push(dialog.message());
      await dialog.accept();
    };
    this.page.on('dialog', handler);
    try {
      await action();
      await expect.poll(() => messages.length, { timeout: 20_000 }).toBeGreaterThanOrEqual(count);
    } finally {
      this.page.off('dialog', handler);
    }
    return messages;
  }

  /** Full-page screenshot, saved under screenshots/ and attached to the HTML and Allure reports. */
  async takeScreenshot(testInfo: TestInfo, name: string): Promise<void> {
    const file = `screenshots/${testInfo.project.name}/${name}.png`;
    await this.page.screenshot({ path: file, fullPage: true });
    await testInfo.attach(name, { path: file, contentType: 'image/png' });
  }
}