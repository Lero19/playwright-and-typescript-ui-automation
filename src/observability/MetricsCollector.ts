export class MetricsCollector {
  private counts = { tests: 0, healed: 0, aiCalls: 0 };
  recordTest(): void { this.counts.tests++; }
  recordHealing(): void { this.counts.healed++; }
  recordAI(): void { this.counts.aiCalls++; }
  snapshot(): Readonly<typeof this.counts> { return this.counts; }
}
