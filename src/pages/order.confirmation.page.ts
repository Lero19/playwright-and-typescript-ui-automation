import { expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import { BasePage } from './base.page.js';
import { S } from './selectors/commerce.selectors.js';
import { Logger } from '../observability/Logger.js';

/** "Thank you" page and order details page. */
export class OrderConfirmationPage extends BasePage {
  private readonly log = new Logger();

  constructor(page: Page) {
    super(page);
  }

  async expectSuccess(): Promise<void> {
    await expect(this.page).toHaveURL(/\/checkout\/completed\/?(?:\?.*)?$/);
    await expect(this.page.locator(S.completed.title)).toContainText(
      /Your order has been successfully processed/i
    );
  }

  async readOrderNumber(): Promise<string> {
    const text = await this.page
      .locator(S.completed.details)
      .filter({ hasText: /Order number/i })
      .first()
      .innerText();
    const match = /order number(?:\s+is)?\s*:?\s*#?(\d+)/i.exec(text);
    if (!match) throw new Error(`Could not read an order number from "${text}"`);

    const detailsLink = this.page.locator(S.completed.detailsLink).first();
    if (await detailsLink.count()) {
      const href = await detailsLink.getAttribute('href');
      expect(href, 'Order details link should carry the same order number').toContain(match[1]);
    }

    this.log.info({ orderNumber: match[1] }, 'Captured order number');
    return match[1];
  }

  async openOrderDetails(orderNumber: string): Promise<void> {
    await this.open(`/orderdetails/${orderNumber}`);
  }

  async expectOrderDetails(orderNumber: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(`/orderdetails/${orderNumber}$`));
    await expect(this.page.locator('.order-number')).toContainText(orderNumber);
  }
}
