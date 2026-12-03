import { BaseAgent, type AgentResult } from './BaseAgent.js';
export class TestDataAgent extends BaseAgent<{field:string;constraints:string},{value:string}> {
  readonly name='TestDataAgent';
  async run(input:{field:string;constraints:string}):Promise<AgentResult<{value:string}>> {
    return {status:'no-action',explanation:`Use deterministic TestDataFactory for ${input.field}; AI generation adapter is not configured.`};
  }
}
