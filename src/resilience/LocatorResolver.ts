import type { Page, Locator } from '@playwright/test';
import { buildLocator, type LocatorDefinition, type LocatorStrategy } from './LocatorRegistry.js';
import { Logger } from '../observability/Logger.js';
export interface ResolvedLocator { locator: Locator; strategy: string; healed: boolean; }
export class LocatorResolver {
  constructor(private readonly logger = new Logger()) {}
  async resolve(page: Page, definition: LocatorDefinition): Promise<ResolvedLocator> {
    const start = Date.now();
    const strategies: LocatorStrategy[] = [definition.primary, ...definition.fallbacks];
    for (const strategy of strategies) {
      const candidate = buildLocator(page, strategy);
      const count = await candidate.count().catch(() => 0);
      if (count !== 1) {
        this.logger.warn({ element: definition.elementName, strategy: strategy.name, count }, 'Candidate not unique');
        continue;
      }
      if (!(await candidate.isVisible().catch(() => false))) continue;
      if (!(await candidate.isEnabled().catch(() => false))) continue;
      const healed = strategy.name !== definition.primary.name;
      this.logger.info({ element: definition.elementName, strategy: strategy.name, healed, durationMs: Date.now()-start }, 'Locator resolved');
      return { locator: candidate, strategy: strategy.name, healed };
    }
    throw new Error(`Deterministic locator strategies exhausted for ${definition.elementName}; AI proposal may be considered by policy.`);
  }
}
