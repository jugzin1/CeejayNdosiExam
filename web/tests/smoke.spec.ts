import { test, expect } from '../features/customFeatures';

/** Quick check that the site is up and the login and sign-up forms open. Needs no password. */
test.describe('Smoke @smoke', () => {
  test('site loads and the login and sign-up forms open', async ({ user }, testInfo) => {
    await user.loginPage.openLoginForm();
    await expect(user.loginPage.loginButton).toBeVisible();
    await user.loginPage.takeScreenshot(testInfo, 'smoke-01-login-form');

    await user.loginPage.openSignUpForm();
    await expect(user.registerPage.groupSelect).toBeVisible();
    await expect(user.registerPage.groupSelect.locator('option', { hasText: 'Do Not Use' })).toBeAttached();
    await user.registerPage.takeScreenshot(testInfo, 'smoke-02-signup-form');
  });
});