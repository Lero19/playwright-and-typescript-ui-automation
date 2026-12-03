import { Before } from '@cucumber/cucumber';
import type { AegisWorld } from '../core/World.js';
Before(async function(this: AegisWorld) {
  this.screenshots.reset();
  await this.start();
});
