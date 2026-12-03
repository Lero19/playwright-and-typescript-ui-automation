import { expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import { BasePage } from './base.page.js';
import { Logger } from '../observability/Logger.js';
import { environment } from '../config/environment.js';

export class PasswordRecoveryPage extends BasePage {
  private readonly log = new Logger();

  constructor(page: Page) {
    super(page);
  }

  async expectOnRecoveryPage(): Promise<void> {
    await expect(this.page).toHaveURL(/\/passwordrecovery(?:\?|$)/);
    await this.expectRecoveryFormReady();
  }

  async recoverPassword(email: string): Promise<void> {
    this.log.info({}, 'Submitting password recovery request');
    await this.expectRecoveryFormReady();
    await this.page.locator('#Email').fill(email, { timeout: environment.timeoutMs });
    await this.page
      .locator('input.password-recovery-button[name="send-email"]')
      .click({ timeout: environment.timeoutMs });
  }

  async expectRecoveryFeedback(): Promise<void> {
    const feedback = this.page
      .locator('.result, .validation-summary-errors, .field-validation-error, .message-error')
      .filter({ hasText: /\S/ })
      .first();
    await expect(feedback).toBeVisible();
  }

  private async expectRecoveryFormReady(): Promise<void> {
    const emailInput = this.page.locator('#Email');
    const submitButton = this.page.locator(
      'input.password-recovery-button[name="send-email"]'
    );

    await expect(emailInput).toBeVisible({ timeout: environment.timeoutMs });
    await expect(emailInput).toBeEnabled({ timeout: environment.timeoutMs });
    await expect(submitButton).toBeVisible({ timeout: environment.timeoutMs });
    await expect(submitButton).toBeEnabled({ timeout: environment.timeoutMs });
  }
}
