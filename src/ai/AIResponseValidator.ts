import type { LocatorProposal } from './AIProvider.js';
export class AIResponseValidator {
  static validate(value:unknown):LocatorProposal {
    if(!value||typeof value!=='object') throw new Error('AI response must be an object');
    const v=value as Record<string,unknown>;
    const kinds=['role','label','placeholder','text','css','id'];
    if(!kinds.includes(String(v.kind))||typeof v.value!=='string'||!v.value.trim()||typeof v.rationale!=='string')
      throw new Error('AI locator proposal failed schema validation');
    return {kind:v.kind as LocatorProposal['kind'],value:v.value,rationale:v.rationale};
  }
}
