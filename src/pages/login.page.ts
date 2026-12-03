import { expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import { BasePage } from './base.page.js';
import { environment } from '../config/environment.js';
import { locatorRegistry } from '../resilience/LocatorRegistry.js';
import { Logger } from '../observability/Logger.js';

export class LoginPage extends BasePage {
  private readonly log = new Logger();

  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await super.open('/login');
    await this.expectOnLoginPage();
  }

  async openFromHeader(): Promise<void> {
    this.log.info({}, 'Opening login form from the header');
    await (await this.resolve(locatorRegistry.loginLink)).click();
    await this.expectOnLoginPage();
  }

  async expectOnLoginPage(): Promise<void> {
    await expect(this.page).toHaveURL(/\/login(?:\?|$)/);
    await expect(this.page.locator('input.login-button, button:has-text("Log in")').first()).toBeVisible();
  }

  async fillCredentials(email: string, password: string): Promise<void> {
    this.log.info({}, 'Entering username and password');
    const emailInput = await this.resolve(locatorRegistry.loginEmail);
    const passwordInput = await this.resolve(locatorRegistry.loginPassword);
    await emailInput.fill(email);
    await passwordInput.fill(password);
  }

  async setRememberMe(remember: boolean): Promise<void> {
    const checkbox = await this.resolve(locatorRegistry.rememberMe);
    if (remember) await checkbox.check();
    else await checkbox.uncheck();
  }

  async submit(): Promise<void> {
    this.log.info({}, 'Submitting login form');
    await (await this.resolve(locatorRegistry.loginSubmit)).click();
  }

  async login(email: string, password: string, remember = false): Promise<void> {
    await this.fillCredentials(email, password);
    await this.setRememberMe(remember);
    await this.submit();
  }

  async expectLoggedInAs(email: string): Promise<void> {
    const account = this.page.locator('.header-links a.account[href="/customer/info"]');
    await expect(account).toBeVisible({ timeout: environment.timeoutMs });
    await expect(account).toHaveText(email, { timeout: environment.timeoutMs });
    await expect(this.page).toHaveURL(`${new URL(environment.baseUrl).origin}/`, {
      timeout: environment.timeoutMs
    });
  }

  async expectLoginRejected(): Promise<void> {
    const error = this.page
      .locator('.validation-summary-errors, .message-error, .field-validation-error')
      .filter({ hasText: /\S/ })
      .first();
    await expect(error).toBeVisible();
  }

  async openPasswordRecovery(): Promise<void> {
    this.log.info({}, 'Opening password recovery form');
    await (await this.resolve(locatorRegistry.forgotPassword)).click();
    await expect(this.page).toHaveURL(/\/passwordrecovery(?:\?|$)/);
  }
}
