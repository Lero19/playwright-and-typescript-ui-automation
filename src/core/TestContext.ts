import type { Browser, BrowserContext, Page } from '@playwright/test';

export class TestContext {
  browser?: Browser;
  context?: BrowserContext;
  page?: Page;
  scenarioName = '';
  correlationId = '';
  getPage(): Page {
    if (!this.page) throw new Error('Page is not initialized for this scenario');
    return this.page;
  }
}
