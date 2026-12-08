import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../utils/BasePage';
import { NewUser } from '../test-data/testData';

export class RegisterPage extends BasePage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly groupSelect: Locator;
  readonly createAccountButton: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.locator('#register-firstName');
    this.lastNameInput = page.locator('#register-lastName');
    this.emailInput = page.locator('#register-email');
    this.passwordInput = page.locator('#register-password');
    this.confirmPasswordInput = page.locator('#register-confirmPassword');
    this.groupSelect = page.locator('#register-group');
    this.createAccountButton = page.locator('#register-submit');
  }

  /** Picks a group by its visible name, e.g. "Do Not Use" (the option text also shows the year). */
  async selectGroup(groupName: string): Promise<void> {
    const option = this.groupSelect.locator('option', { hasText: groupName }).first();
    await expect(option).toBeAttached(); // groups load from the API after the form opens
    const value = await option.getAttribute('value');
    await this.groupSelect.selectOption(value!);
  }

  /** Fills the form, submits it and returns the alert message the site shows. */
  async registerUser(user: NewUser): Promise<string> {
    await this.verifyElementVisible(this.firstNameInput);
    await this.enterText(this.firstNameInput, user.firstName);
    await this.enterText(this.lastNameInput, user.lastName);
    await this.enterText(this.emailInput, user.email);
    await this.enterText(this.passwordInput, user.password);
    await this.enterText(this.confirmPasswordInput, user.password);
    await this.selectGroup(user.group);
    const [message] = await this.acceptDialogs(() => this.clickElement(this.createAccountButton));
    return message;
  }
}