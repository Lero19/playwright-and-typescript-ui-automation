import { expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import { BasePage } from './base.page.js';
import { locatorRegistry } from '../resilience/LocatorRegistry.js';
import { Logger } from '../observability/Logger.js';
import { environment } from '../config/environment.js';

export class HomePage extends BasePage {
  private readonly log = new Logger();

  constructor(page: Page) {
    super(page);
  }

  async navigate(): Promise<void> {
    this.log.info({ url: environment.baseUrl }, 'Opening Demo Web Shop home page');
    await this.open('/');
    await expect(this.page.locator('.header')).toBeVisible({ timeout: environment.timeoutMs });
  }

  async clickRegister(): Promise<void> {
    await (await this.resolve(locatorRegistry.registerLink)).click();
    await this.page.waitForURL(/\/register(?:\?|$)/);
  }

  async expectLoggedInAs(email: string): Promise<void> {
    const account = this.page.locator('.header-links a.account');
    await expect(account).toHaveText(email);
    await expect(this.page.locator('.header-links a.ico-logout')).toBeVisible();
    await expect(this.page.locator('.header-links a.ico-login')).toHaveCount(0);
  }
}
