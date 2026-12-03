import type { Page } from '@playwright/test';
import { BasePage } from './base.page.js';
export class SearchPage extends BasePage {
  constructor(page: Page) { super(page); }
  async search(term: string): Promise<void> {
    const input = await this.healing.get(this.page, 'searchBox');
    await input.locator.fill(term);
    const button = await this.healing.get(this.page, 'searchButton');
    await button.locator.click();
  }
  async resultsVisible(): Promise<boolean> { return this.page.locator('.search-results').isVisible(); }
}
