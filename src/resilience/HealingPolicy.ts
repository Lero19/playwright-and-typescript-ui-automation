export interface HealingPolicyConfig {
  deterministicFirst: boolean; allowAI: boolean; maxCandidates: number;
  requireUnique: boolean; requireVisible: boolean; requireEnabled: boolean;
}
export const defaultHealingPolicy: HealingPolicyConfig = {
  deterministicFirst: true,
  allowAI: process.env.AI_HEALING_ENABLED === 'true',
  maxCandidates: 8,
  requireUnique: true,
  requireVisible: true,
  requireEnabled: true
};
