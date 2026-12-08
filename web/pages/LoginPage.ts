import { Locator, Page } from '@playwright/test';
import { BasePage } from '../utils/BasePage';

export class LoginPage extends BasePage {
  readonly navLoginButton: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly signUpLink: Locator;

  constructor(page: Page) {
    super(page);
    this.navLoginButton = page.locator('.nav-user-section .user-pill');
    this.emailInput = page.locator('#login-email');
    this.passwordInput = page.locator('#login-password');
    this.loginButton = page.locator('#login-submit');
    this.signUpLink = page.locator('#signup-toggle');
  }

  /** Opens the site and the login form. */
  async openLoginForm(): Promise<void> {
    await this.goToUrl('/');
    await this.clickElement(this.navLoginButton);
    await this.verifyElementVisible(this.emailInput);
  }

  /**
   * Logs in and waits until the nav shows "Menu". If the site rejects the login it shows an
   * alert (wrong password, pending approval...), which Playwright would silently dismiss, so
   * we catch it and fail with the site's own message instead of a vague timeout.
   */
  async userLogin(email: string, password: string): Promise<void> {
    await this.enterText(this.emailInput, email);
    await this.enterText(this.passwordInput, password);

    const loggedIn = this.page
      .locator('.nav-user-section .user-pill', { hasText: 'Menu' })
      .waitFor({ state: 'visible', timeout: 30_000 })
      .then(() => ({ ok: true as const }))
      .catch(() => ({ ok: false as const, reason: 'Menu never appeared after clicking Login' }));
    const rejected = this.page
      .waitForEvent('dialog', { timeout: 30_000 })
      .then(async (dialog) => {
        const message = dialog.message();
        await dialog.accept();
        return { ok: false as const, reason: `the site said: "${message}"` };
      })
      .catch(() => new Promise<never>(() => {})); // no alert: let the other branch decide

    await this.clickElement(this.loginButton);
    const result = await Promise.race([loggedIn, rejected]);
    if (!result.ok) throw new Error(`Login failed for ${email}: ${result.reason}`);
  }

  async openSignUpForm(): Promise<void> {
    await this.clickElement(this.signUpLink);
  }
}