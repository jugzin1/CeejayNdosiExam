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

      await test.step('3. Admin makes the new user an admin', async () => {
      await admin.adminPanelPage.openUsers();
      const messages = await admin.adminPanelPage.changeRole(newUser.email, 'admin');
      expect(messages.join(' | '), 'role change dialogs').toMatch(/updated to "admin" successfully/i);
      await admin.adminPanelPage.takeScreenshot(testInfo, '03-made-admin');
    });

    await test.step('4. Log in with the new user', 
    async () => {
      await user.loginPage.openLoginForm();
      await user.loginPage.userLogin(newUser.email, newUser.password);
      await user.homePage.takeScreenshot(testInfo, '04-logged-in');
    });

      await test.step('5. Verify the new user is logged in', async () => {
      await expect(user.homePage.menuButton).toBeVisible();
      await expect(user.homePage.welcomeHeading).toContainText('Welcome');
      await expect(user.homePage.welcomeHeading).toContainText(newUser.firstName);
      await user.homePage.takeScreenshot(testInfo, '05-welcome');
    });
   });
});    