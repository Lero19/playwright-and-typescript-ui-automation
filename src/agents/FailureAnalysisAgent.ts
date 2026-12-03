import { BaseAgent, type AgentResult } from './BaseAgent.js';
export interface FailureEvidence { scenario:string; error:string; networkFailures:string[]; consoleLogs:string[]; }
export interface FailureAnalysis { category:'product-defect'|'environment'|'automation'|'test-data'|'unknown'; hypothesis:string; nextStep:string; confidence:number; }
export class FailureAnalysisAgent extends BaseAgent<FailureEvidence,FailureAnalysis> {
  readonly name='FailureAnalysisAgent';
  async run(input:FailureEvidence):Promise<AgentResult<FailureAnalysis>> {
    const is503=input.networkFailures.some(x=>x.includes('503'));
    const data:FailureAnalysis={ category:is503?'environment':'unknown', hypothesis:is503?'Service returned HTTP 503; likely environment/service availability issue.':'Insufficient evidence for reliable classification.', nextStep:'Inspect trace, network response, and service health. Do not auto-modify tests.', confidence:is503?0.65:0.2 };
    return { status:'success', data, explanation:'Rule-based safe starter; connect an LLM behind the AI provider interface for richer analysis.' };
  }
}
