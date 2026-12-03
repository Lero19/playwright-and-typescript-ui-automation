export interface TestTelemetryEvent {
  runId: string; scenario: string; status: 'passed'|'failed'|'skipped';
  durationMs: number; workerId: string; healedLocators: number; aiCalls: number;
}
export class TestTelemetry {
  static emit(event: TestTelemetryEvent): void { console.log(JSON.stringify({ type: 'test-telemetry', ...event })); }
}
