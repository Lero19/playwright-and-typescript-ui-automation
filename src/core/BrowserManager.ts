import { chromium, type Browser } from '@playwright/test';

export class BrowserManager {
  private browser?: Browser;
  async launch(): Promise<Browser> {
    this.browser = await chromium.launch({ headless: process.env.HEADLESS !== 'false' });
    return this.browser;
  }
  async close(): Promise<void> { await this.browser?.close(); }
}
