import { BaseAgent, type AgentResult } from './BaseAgent.js';
export interface TestRiskInput { name:string; businessCriticality:number; recentFailureRate:number; changedAreaMatch:number; }
export class TestPrioritizationAgent extends BaseAgent<TestRiskInput[],TestRiskInput[]> {
  readonly name='TestPrioritizationAgent';
  async run(input:TestRiskInput[]):Promise<AgentResult<TestRiskInput[]>> {
    const ranked=[...input].sort((a,b)=>(b.businessCriticality*b.recentFailureRate+b.changedAreaMatch)-(a.businessCriticality*a.recentFailureRate+a.changedAreaMatch));
    return {status:'success',data:ranked,explanation:'Starter deterministic risk ranking; can be augmented with AI explanations.'};
  }
}
