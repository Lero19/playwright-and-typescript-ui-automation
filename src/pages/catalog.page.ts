import { expect } from '@playwright/test';
import type { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page.js';
import { S } from './selectors/commerce.selectors.js';
import { Logger } from '../observability/Logger.js';
import { parseMoney } from './money.js';
import { LoggingUtils } from '../observability/LoggingUtils.js';

export interface AddedProduct {
  name: string;
  unitPrice: number;
}

/** Product grids (category pages, search results) and the header cart badge. */
export class CatalogPage extends BasePage {
  private readonly log = new Logger();

  constructor(page: Page) {
    super(page);
  }

  private productCard(name: string): Locator {
    return this.page
      .locator(S.catalog.productItem)
      .filter({ has: this.page.getByRole('link', { name, exact: true }) })
      .first();
  }

  async expectSearchResultContains(name: string): Promise<void> {
    await expect(
      this.page.locator(S.search.resultTitles).filter({ hasText: name }).first()
    ).toBeVisible();
  }

  async addToCart(name: string): Promise<AddedProduct> {
    await LoggingUtils.log('info', 'adding product to the cart' + name);
    const card = this.productCard(name);
    await expect(card, `Product "${name}" should be listed`).toBeVisible();

    const unitPrice = parseMoney(await card.locator(S.catalog.actualPrice).first().innerText());
    const listButton = card.locator(S.catalog.listAddToCart).first();
    if (await listButton.count()) {
      await listButton.click();
    } else {
      await card.locator(S.catalog.productTitle).getByText(name, { exact: true }).click();
      await this.page.locator(S.catalog.detailAddToCart).first().click();
    }

    // The shop confirms asynchronously with a green notification bar.
    await expect(this.page.locator(S.catalog.successBar)).toBeVisible();
    const close = this.page.locator(S.catalog.closeBar).first();
    if (await close.isVisible().catch(() => false)) await close.click();
    return { name, unitPrice };
  }

  async expectCartBadge(count: number): Promise<void> {
    await expect(this.page.locator(S.catalog.cartQty)).toHaveText(`(${count})`);
  }
}
