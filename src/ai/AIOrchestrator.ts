import type { AIProvider, LocatorProposalRequest, LocatorProposal } from './AIProvider.js';
export class AIOrchestrator {
  constructor(private readonly provider?:AIProvider, private readonly budgetUsd=Number(process.env.AI_BUDGET_USD??1)) {}
  async propose(request:LocatorProposalRequest):Promise<LocatorProposal|null> {
    if(process.env.AI_HEALING_ENABLED!=='true'||!this.provider||this.budgetUsd<=0) return null;
    return this.provider.proposeLocator(request);
  }
}
