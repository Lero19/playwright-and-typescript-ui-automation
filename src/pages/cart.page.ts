import { expect } from '@playwright/test';
import type { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page.js';
import { S } from './selectors/commerce.selectors.js';
import { Logger } from '../observability/Logger.js';
import { parseMoney, round2 } from './money.js';
import { LoggingUtils } from '../observability/LoggingUtils.js';

/** Shopping cart page. Keeps the existing openCart() used by common.steps.ts. */
export class CartPage extends BasePage {
  private readonly log = new Logger();

  constructor(page: Page) {
    super(page);
  }

  async openCart(): Promise<void> {
    await LoggingUtils.log('info', 'Opening the shopping cart');
    await this.page.locator(S.catalog.cartLink).click();
    await expect(this.page).toHaveURL(/\/cart(?:\?|$)/);
  }

  private row(name: string): Locator {
    return this.page
      .locator(S.cart.row)
      .filter({ has: this.page.getByRole('link', { name, exact: true }) });
  }

  async expectLine(name: string, unitPrice: number, qty: number): Promise<void> {
    const row = this.row(name);
    await expect(row, `Cart should contain "${name}"`).toBeVisible();
    await expect.poll(async () => parseMoney(await row.locator(S.cart.unitPrice).innerText())).toBe(unitPrice);
    await expect(row.locator(S.cart.qtyInput)).toHaveValue(String(qty));
    await expect
      .poll(async () => parseMoney(await row.locator(S.cart.lineTotal).innerText()))
      .toBe(round2(unitPrice * qty));
  }

  async updateQuantity(name: string, quantity: number): Promise<void> {
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new Error(`Cart quantity must be a positive integer; received ${quantity}.`);
    }

    const row = this.row(name);
    await expect(row, `Cart should contain "${name}"`).toBeVisible();
    await row.locator(S.cart.qtyInput).fill(String(quantity));
    await this.page.locator(S.cart.update).click();
    await expect(row.locator(S.cart.qtyInput)).toHaveValue(String(quantity));
  }

  async expectLineCount(count: number): Promise<void> {
    await expect(this.page.locator(S.cart.row)).toHaveCount(count);
  }

  /** Picks the delivery country; the shop then populates the state list on its own. */
  async chooseCountry(country: string): Promise<void> {
    const select = this.page.locator(S.cart.country);
    await select.selectOption({ label: country });
    await expect(this.page.locator(`${S.cart.state} option`).nth(1)).toBeAttached();
  }

  async clearAll(): Promise<void> {
    const rows = this.page.locator(S.cart.row);
    const count = await rows.count();
    if (count === 0) {
      await this.expectEmpty();
      return;
    }

    this.log.info({ count }, 'Removing all products from the shopping cart');
    for (let index = 0; index < count; index += 1) {
      await rows.nth(index).locator(S.cart.removeCheckbox).check();
    }
    await this.page.locator(S.cart.update).click();
    await this.expectEmpty();
    await expect(this.page.locator(S.catalog.cartQty)).toHaveText('(0)');
  }

  async expectEmpty(): Promise<void> {
    await expect(this.page.locator(S.cart.row)).toHaveCount(0);
    await expect(this.page.locator(S.cart.emptyMessage)).toContainText(/your shopping cart is empty/i);
  }

  async acceptTermsAndCheckout(): Promise<void> {
    this.log.info({}, 'Accepting terms of service and starting checkout');
    await this.page.locator(S.cart.terms).check();
    await this.page.locator(S.cart.checkout).click();

    // Anonymous visitors are offered "Checkout as Guest"; signed-in customers go straight through.
    const guest = this.page.locator(S.cart.guestCheckout);
    if (await guest.isVisible().catch(() => false)) {
      await guest.click();
    }
    await expect(this.page).toHaveURL(/\/onepagecheckout/);
  }
}
