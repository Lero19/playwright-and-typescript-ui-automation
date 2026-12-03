import { BaseAgent, type AgentResult } from './BaseAgent.js';
export class QualityRiskAgent extends BaseAgent<{failed:number;passed:number;criticalFailures:number},{risk:'low'|'medium'|'high'}> {
  readonly name='QualityRiskAgent';
  async run(i:{failed:number;passed:number;criticalFailures:number}):Promise<AgentResult<{risk:'low'|'medium'|'high'}>> {
    const total=i.failed+i.passed; const rate=total?i.failed/total:0;
    const risk=i.criticalFailures>0||rate>.2?'high':rate>.05?'medium':'low';
    return {status:'success',data:{risk},explanation:'Initial rule-based quality risk estimate.'};
  }
}
