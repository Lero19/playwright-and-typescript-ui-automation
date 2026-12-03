import type { HealingResult } from './HealingResult.js';
export class HealingHistory {
  private readonly events: HealingResult[] = [];
  add(event: HealingResult): void { this.events.push(event); }
  all(): readonly HealingResult[] { return this.events; }
  healedCount(): number { return this.events.filter(e => e.status === 'healed').length; }
}
