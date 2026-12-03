import { environment } from './environment.js';

export const playwrightConfig = {
  browserName: 'chromium',
  defaultTimeoutMs: environment.timeoutMs,
  traceOnFailure: true
} as const;
