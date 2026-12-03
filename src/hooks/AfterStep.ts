import { AfterStep } from '@cucumber/cucumber';
import type { AegisWorld } from '../core/World.js';

AfterStep(async function(this: AegisWorld, { pickleStep }) {
  if (!this.page) return;

  try {
    await this.screenshots.attachStepScreenshot(
      this.page,
      (data, options) => this.attach(data, options),
      pickleStep.text
    );
  } catch (error) {
    await this.log(`Could not attach screenshot for step "${pickleStep.text}": ${String(error)}`);
  }
});
