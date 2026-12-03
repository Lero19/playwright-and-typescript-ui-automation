export interface HealingResult {
  elementName: string; primary: string; recoveredBy?: string;
  status: 'primary'|'healed'|'failed'|'ambiguous';
  durationMs: number; aiUsed: boolean;
}
