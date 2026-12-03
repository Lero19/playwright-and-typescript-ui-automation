import { describe,it,expect } from 'vitest';
import { locatorRegistry } from '../../src/resilience/LocatorRegistry.js';
describe('LocatorRegistry',()=>{it('defines explicit primary and fallback locator strategies',()=>{
  expect(locatorRegistry.searchBox.primary.kind).toBe('id');
  expect(locatorRegistry.searchBox.fallbacks.length).toBeGreaterThan(0);
  expect(locatorRegistry.searchBox.allowAI).toBe(true);
});});
