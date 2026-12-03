import type { Page, Locator } from '@playwright/test';
import { locatorRegistry } from './LocatorRegistry.js';
import { LocatorResolver } from './LocatorResolver.js';
import { Logger } from '../observability/Logger.js';
export interface HealingResolution { locator: Locator; healed: boolean; strategy: string; }
export class SelfHealingEngine {
  private readonly resolver = new LocatorResolver();
  constructor(private readonly logger = new Logger()) {}
  async get(page: Page, name: keyof typeof locatorRegistry): Promise<HealingResolution> {
    const def = locatorRegistry[name];
    const result = await this.resolver.resolve(page, def);
    if (result.healed) this.logger.warn({ elementName: name, recoveredBy: result.strategy, aiUsed: false }, 'SELF_HEALING_EVENT');
    return result;
  }
}
