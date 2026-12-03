export function parseMoney(text: string): number {
  const match = text.replace(/,/g, '').match(/-?\d+(?:\.\d+)?/);
  if (!match) {
    throw new Error(`No amount found in "${text}"`);
  }
  return Number(match[0]);
}

export const round2 = (value: number): number => Math.round(value * 100) / 100;

export function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Exact, whitespace-tolerant match for text that the site pads with new lines. */
export function exactText(text: string): RegExp {
  return new RegExp(`^\\s*${escapeRegExp(text)}\\s*$`);
}