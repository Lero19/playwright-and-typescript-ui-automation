import { expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import { BasePage } from './base.page.js';
import { locatorRegistry } from '../resilience/LocatorRegistry.js';
import { Logger } from '../observability/Logger.js';
import { environment } from '../config/environment.js';

export class PasswordRecoveryPage extends BasePage {
  private readonly log = new Logger();

  constructor(page: Page) {
    super(page);
  }

  async expectOnRecoveryPage(): Promise<void> {
    await expect(this.page).toHaveURL(/\/passwordrecovery(?:\?|$)/);
    await expect(this.page.locator('#Email')).toBeVisible({ timeout: environment.timeoutMs });
    await expect(
      this.page.locator('input.password-recovery-button[name="send-email"]')
    ).toBeVisible({ timeout: environment.timeoutMs });
    await this.resolve(locatorRegistry.recoveryEmail);
    await this.resolve(locatorRegistry.recoverySubmit);
  }

  async recoverPassword(email: string): Promise<void> {
    this.log.info({}, 'Submitting password recovery request');
    await (await this.resolve(locatorRegistry.recoveryEmail)).fill(email);
    await (await this.resolve(locatorRegistry.recoverySubmit)).click();
  }

  async expectRecoveryFeedback(): Promise<void> {
    const feedback = this.page
      .locator('.result, .validation-summary-errors, .field-validation-error, .message-error')
      .filter({ hasText: /\S/ })
      .first();
    await expect(feedback).toBeVisible();
  }
}
