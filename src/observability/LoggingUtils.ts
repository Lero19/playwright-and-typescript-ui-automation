import { logger } from './Logger.js';

const validLevels = new Set(['info', 'debug', 'error', 'warn']);

export class LoggingUtils {
  static async log(logLevel: string, message: string): Promise<void> {
    const level = logLevel.toLowerCase();
    if (!validLevels.has(level)) {
      logger.error(`Invalid log level "${logLevel}". Use info, debug, error, or warn.`);
      return;
    }

    logger.log({ level, message });
  }
}
