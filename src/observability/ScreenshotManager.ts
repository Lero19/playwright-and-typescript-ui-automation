import type { Page } from '@playwright/test';

export interface AttachmentOptions {
  mediaType: string;
  fileName?: string;
}

export type AttachmentHandler = (
  data: Buffer,
  options: AttachmentOptions
) => void | Promise<void>;

export class ScreenshotManager {
  private stepNumber = 0;

  reset(): void {
    this.stepNumber = 0;
  }

  async attachStepScreenshot(
    page: Page,
    attach: AttachmentHandler,
    stepName: string
  ): Promise<void> {
    this.stepNumber += 1;
    const number = String(this.stepNumber).padStart(3, '0');
    const fileName = `step-${number}-${toFilePart(stepName)}.png`;
    const image = await page.screenshot({ animations: 'disabled' });
    await attach(image, { mediaType: 'image/png', fileName });
  }
}

function toFilePart(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80) || 'step';
}
