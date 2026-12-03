import { promises as fs } from 'node:fs';
import { dirname, resolve } from 'node:path';
import type { PlacedOrder } from './commerce-context.js';

/**
 * Persists every placed order as one JSON line in test-results/orders.jsonl.
 * JSON Lines + append keeps it safe when scenarios run in parallel, and the file
 * doubles as an audit trail of the test data your suite creates in the shop.
 */
export class OrderStore {
  constructor(
    private readonly file: string = resolve(process.cwd(), 'test-results', 'orders.jsonl')
  ) {}

  async save(order: PlacedOrder): Promise<void> {
    await fs.mkdir(dirname(this.file), { recursive: true });
    await fs.appendFile(this.file, `${JSON.stringify(order)}\n`, 'utf8');
  }

  async readAll(): Promise<PlacedOrder[]> {
    try {
      const raw = await fs.readFile(this.file, 'utf8');
      return raw
        .split('\n')
        .filter((line) => line.trim().length > 0)
        .map((line) => JSON.parse(line) as PlacedOrder);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return [];
      throw error;
    }
  }

  async latest(): Promise<PlacedOrder | undefined> {
    const all = await this.readAll();
    return all[all.length - 1];
  }
}