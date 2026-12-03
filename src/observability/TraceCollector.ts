import type { BrowserContext } from '@playwright/test';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { AttachmentHandler } from './ScreenshotManager.js';

export class TraceCollector {
  private started = false;

  async start(context: BrowserContext): Promise<void> {
    await context.tracing.start({ screenshots: true, snapshots: true, sources: true });
    this.started = true;
  }

  async attach(
    context: BrowserContext,
    attach: AttachmentHandler,
    scenarioName: string
  ): Promise<void> {
    if (!this.started) return;

    const directory = await mkdtemp(join(tmpdir(), 'aegis-trace-'));
    const filePart = toFilePart(scenarioName);
    const tracePath = join(directory, `${filePart}.zip`);

    try {
      await context.tracing.stop({ path: tracePath });
      this.started = false;
      const trace = await readFile(tracePath);
      await attach(trace, {
        mediaType: 'application/zip',
        fileName: `${filePart}-trace.zip`
      });
    } finally {
      if (this.started) {
        await context.tracing.stop().catch(() => undefined);
        this.started = false;
      }
      await rm(directory, { recursive: true, force: true });
    }
  }
}

function toFilePart(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80) || 'scenario';
}
