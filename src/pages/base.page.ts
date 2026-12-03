import type { Page } from '@playwright/test';
import { SelfHealingEngine } from '../resilience/SelfHealingEngine.js';
import type { Locator } from '@playwright/test';
import type { LocatorDefinition } from '../resilience/LocatorRegistry.js';
import { LocatorResolver } from '../resilience/LocatorResolver.js';
import { environment } from '../config/environment.js';

export abstract class BasePage {
  protected readonly healing = new SelfHealingEngine();
  private readonly resolver = new LocatorResolver();

  constructor(protected readonly page: Page) {}

  async open(path = '/'): Promise<void> {
    await this.page.goto(new URL(path, `${environment.baseUrl}/`).toString(), {
      waitUntil: 'commit'
    });
  }

  protected async resolve(definition: LocatorDefinition): Promise<Locator> {
    return (await this.resolver.resolve(this.page, definition)).locator;
  }
}
