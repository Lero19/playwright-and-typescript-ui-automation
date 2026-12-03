import { BaseAgent, type AgentResult } from './BaseAgent.js';
import type { LocatorProposalRequest, LocatorProposal } from '../ai/AIProvider.js';
export class LocatorIntelligenceAgent extends BaseAgent<LocatorProposalRequest, LocatorProposal> {
  readonly name = 'LocatorIntelligenceAgent';
  async run(input: LocatorProposalRequest): Promise<AgentResult<LocatorProposal>> {
    return { status: 'no-action', explanation: `AI provider not configured; collected ${input.failedStrategies.length} failed strategies.` };
  }
}
