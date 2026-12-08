import { Locator, Page } from '@playwright/test';
import { BasePage } from '../utils/BasePage';

/** What a logged-in user sees: the dashboard welcome and the account Menu in the nav bar. */
export class HomePage extends BasePage {
  readonly welcomeHeading: Locator;
  readonly menuButton: Locator;
  readonly accountDropdown: Locator;
  readonly adminPanelItem: Locator;
  readonly logoutItem: Locator;

  constructor(page: Page) {
    super(page);
    this.welcomeHeading = page.locator('.dashboard-welcome h2');
    this.menuButton = page.locator('.nav-user-section .user-pill', { hasText: 'Menu' });
    this.accountDropdown = page.locator('.nav-user-section .nav-dropdown.open');
    this.adminPanelItem = this.accountDropdown.getByRole('button', { name: /Admin Panel/ });
    this.logoutItem = this.accountDropdown.getByRole('button', { name: /Logout/ });
  }

  async openAccountMenu(): Promise<void> {
    await this.clickElement(this.menuButton);
    await this.verifyElementVisible(this.accountDropdown);
  }

  async openAdminPanel(): Promise<void> {
    await this.openAccountMenu();
    await this.clickElement(this.adminPanelItem);
  }
}