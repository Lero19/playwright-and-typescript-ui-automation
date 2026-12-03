import { describe,it,expect } from 'vitest';
import { AIResponseValidator } from '../../src/ai/AIResponseValidator.js';
describe('AIResponseValidator',()=>{it('rejects malformed locator proposals',()=>{expect(()=>AIResponseValidator.validate({kind:'click',value:'x'})).toThrow();});
it('accepts a typed locator proposal',()=>{expect(AIResponseValidator.validate({kind:'css',value:'#submit',rationale:'stable'}).value).toBe('#submit');});});
