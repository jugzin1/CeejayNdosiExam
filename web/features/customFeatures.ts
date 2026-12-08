import { test as base, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { HomePage } from '../pages/HomePage';
import { AdminPanelPage } from '../pages/AdminPanelPage';

/** Every page object, built on one browser page. */
export interface Pages {
  page: Page;
  loginPage: LoginPage;
  registerPage: RegisterPage;
  homePage: HomePage;
  adminPanelPage: AdminPanelPage;
}

function buildPages(page: Page): Pages {
  return {
    page,
    loginPage: new LoginPage(page),
    registerPage: new RegisterPage(page),
    homePage: new HomePage(page),
    adminPanelPage: new AdminPanelPage(page),
  };
}

type Fixtures = {
  /** The new user's browser (the test's default page). */
  user: Pages;
  /** A separate browser context for the admin, so the two sessions never log each other out. */
  admin: Pages;
};

export const test = base.extend<Fixtures>({
  user: async ({ page }, use) => {
    await use(buildPages(page));
  },
  admin: async ({ browser }, use, testInfo) => {
    const context = await browser.newContext({
      baseURL: testInfo.project.use.baseURL,
      viewport: testInfo.project.use.viewport,
    });
    const page = await context.newPage();
    await use(buildPages(page));
    await context.close();
  },
});

export { expect } from '@playwright/test';