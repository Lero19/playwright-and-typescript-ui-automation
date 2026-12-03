import { AfterAll } from '@cucumber/cucumber';
import { closeLogger } from '../observability/Logger.js';

AfterAll(async function() {
  await closeLogger();
});
