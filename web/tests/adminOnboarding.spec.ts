import { test, expect } from '../features/customFeatures';
import { adminUser, createUniqueUser } from '../test-data/testData';

test.describe('New user onboarding to admin @web @regression', () => {
   test('a newly registered user is approved, made admin and can log in as admin', async ({ user, admin }, testInfo) => {
    const newUser = createUniqueUser();
    await testInfo.attach('new-user.json', {
      body: JSON.stringify({ ...newUser, password: '***' }, null, 2),
      contentType: 'application/json',
    });

    await test.step('1. Register a new user in the "Do Not Use" group', async () => {
      await user.loginPage.openLoginForm();
      await user.loginPage.openSignUpForm();
      const message = await user.registerPage.registerUser(newUser);
      await user.registerPage.takeScreenshot(testInfo, '01-registered');
      expect(message, 'registration alert').toMatch(/success|pending/i);
    });

    
      await test.step('2. Admin approves the new user', async () => {
      await admin.loginPage.openLoginForm();
      await admin.loginPage.userLogin(adminUser.email, adminUser.password);
      await expect(admin.homePage.menuButton).toBeVisible();
      await admin.homePage.openAdminPanel();
      await admin.adminPanelPage.openApprovals();
      await admin.adminPanelPage.approveUser(newUser.email);
      await admin.adminPanelPage.takeScreenshot(testInfo, '02-approved');
    });

    // Steps 3 to 6 are added here, one at a time.
  });
});