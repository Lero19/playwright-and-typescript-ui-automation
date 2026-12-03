import { After } from '@cucumber/cucumber';
import type { AegisWorld } from '../core/World.js';
After(async function(this:AegisWorld, scenario) {
  try {
    if (this.context) {
      try {
        await this.traceCollector.attach(
          this.context,
          (data, options) => this.attach(data, options),
          scenario.pickle.name
        );
      } catch (error) {
        await this.log(`Could not attach Playwright trace: ${String(error)}`);
      }
    }
  } finally {
    await this.stop();
  }
});
