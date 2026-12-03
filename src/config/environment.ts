function positiveInteger(value: string | undefined, fallback: number, name: string): number {
  if (value === undefined || value.trim() === '') return fallback;

  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw new Error(`${name} must be a positive integer.`);
  }
  return parsed;
}

export const environment = {
  baseUrl: new URL(process.env.BASE_URL ?? 'https://demowebshop.tricentis.com').toString().replace(/\/$/, ''),
  headless: process.env.HEADLESS !== 'false',
  timeoutMs: positiveInteger(process.env.DEFAULT_TIMEOUT_MS, 15_000, 'DEFAULT_TIMEOUT_MS'),
  cucumberTimeoutMs: positiveInteger(process.env.CUCUMBER_TIMEOUT_MS, 30_000, 'CUCUMBER_TIMEOUT_MS'),
  email: process.env.TEST_USER_EMAIL ?? '',
  password: process.env.TEST_USER_PASSWORD ?? ''
};
