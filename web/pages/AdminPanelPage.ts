import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../utils/BasePage';

export type Role = 'user' | 'admin' | 'instructor';

export class AdminPanelPage extends BasePage {
  readonly sidebar: Locator;
  readonly approvalsTab: Locator;
  readonly usersTab: Locator;
  readonly approvalsSearch: Locator;
  readonly usersSearch: Locator;

  constructor(page: Page) {
    super(page);
    this.sidebar = page.locator('.admin-sidebar');
    this.approvalsTab = this.sidebar.getByRole('button', { name: 'Approvals', exact: false });
    this.usersTab = this.sidebar.getByRole('button', { name: 'Users', exact: false });
    this.approvalsSearch = page.getByPlaceholder('Search by name or email...');
    this.usersSearch = page.getByPlaceholder(/Search users/);
  }

  async openApprovals(): Promise<void> {
    await this.clickElement(this.approvalsTab.first());
    await expect(this.page.getByText(/User Approvals/).first()).toBeVisible();
  }

  async openUsers(): Promise<void> {
    await this.clickElement(this.usersTab.first());
    await expect(this.page.getByText(/User Management/).first()).toBeVisible();
  }

  rowFor(email: string): Locator {
    return this.page.locator('table tbody tr', { hasText: email });
  }

  /** Approvals tab: find the pending user by email and click Approve. */
  async approveUser(email: string): Promise<void> {
    await this.enterText(this.approvalsSearch, email);
    const row = this.rowFor(email);
    await expect(row).toBeVisible();
    await this.clickElement(row.getByRole('button', { name: /Approve$/ }));
    await expect(this.page.getByText('User approved successfully!')).toBeVisible();
  }

  roleSelectFor(email: string): Locator {
    // Each row has two dropdowns (group and role); the role one is the dropdown offering "instructor".
    return this.rowFor(email).locator('select').filter({ has: this.page.locator('option[value="instructor"]') });
  }

  /** Users tab: change a user's role. The site asks to confirm, then shows a success alert. */
  async changeRole(email: string, role: Role): Promise<string[]> {
    await this.enterText(this.usersSearch, email);
    const select = this.roleSelectFor(email);
    await expect(select).toBeVisible();
    const messages = await this.acceptDialogs(async () => {
      await select.selectOption(role);
    }, 2);
    await expect(select).toHaveValue(role);
    return messages;
  }
}