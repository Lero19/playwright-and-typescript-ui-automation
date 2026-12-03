export interface AIUsage { agent:string; requestCount:number; inputTokens:number; outputTokens:number; estimatedCostUsd:number; accepted:boolean; }
export class AIUsageTracker {
  private entries:AIUsage[]=[];
  record(entry:AIUsage):void { this.entries.push(entry); }
  totalCost():number { return this.entries.reduce((sum,e)=>sum+e.estimatedCostUsd,0); }
  all():readonly AIUsage[] { return this.entries; }
}
