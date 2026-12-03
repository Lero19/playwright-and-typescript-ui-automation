import { expect } from '@playwright/test';
import type { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page.js';
import { S } from './selectors/commerce.selectors.js';
import { Logger } from '../observability/Logger.js';
import { escapeRegExp, exactText } from './money.js';

/** Header mega-menu, sidebar category list and category landing pages. */
export class NavigationPage extends BasePage {
  private readonly log = new Logger();
  private lastHref?: string;

  constructor(page: Page) {
    super(page);
  }

  private topLevelItem(name: string): Locator {
    return this.page
      .locator(`${S.nav.topMenu} > li`)
      .filter({ has: this.page.getByRole('link', { name, exact: true }) })
      .first();
  }

  async openTopLevel(name: string): Promise<void> {
    this.log.info({ name }, 'Opening top-level category from the header menu');
    const link = this.topLevelItem(name).getByRole('link', { name, exact: true }).first();
    this.lastHref = (await link.getAttribute('href')) ?? undefined;
    await link.click();
  }

  async openSubCategory(parent: string, child: string): Promise<void> {
    this.log.info({ parent, child }, 'Opening sub-category from the header menu');
    const item = this.topLevelItem(parent);
    await item.hover();
    const link = item.locator('ul.sublist').getByRole('link', { name: child, exact: true });
    await expect(link).toBeVisible();
    this.lastHref = (await link.getAttribute('href')) ?? undefined;
    await link.click();
  }

  async openFromSidebar(name: string): Promise<void> {
    this.log.info({ name }, 'Opening category from the sidebar');
    const link = this.page
      .locator(S.nav.sidebarCategories)
      .getByRole('link', { name, exact: true });
    this.lastHref = (await link.getAttribute('href')) ?? undefined;
    await link.click();
  }

  async expectSidebarCategories(names: string[]): Promise<void> {
    for (const name of names) {
      await expect(
        this.page.locator(S.nav.sidebarCategories).getByRole('link', { name, exact: true })
      ).toBeVisible();
    }
  }

  async expectCategoryPage(title: string): Promise<void> {
    await expect(this.page.locator(S.nav.pageTitle)).toHaveText(exactText(title));
    if (this.lastHref) {
      await expect(this.page).toHaveURL(new RegExp(`${escapeRegExp(this.lastHref)}(?:\\?.*)?$`));
    }
  }
}
