import { mkdirSync } from 'node:fs';
import { once } from 'node:events';
import { join } from 'node:path';
import winston from 'winston';
import 'winston-daily-rotate-file';

const logDirectory = join(process.cwd(), 'logs');
mkdirSync(logDirectory, { recursive: true });

const consoleFormat = winston.format.combine(
  winston.format.colorize({ all: true }),
  winston.format.align(),
  winston.format.timestamp({ format: 'YYYY-MM-DD hh:mm:ss.SSS A' }),
  winston.format.printf((info) => formatLine(info))
);

const fileFormat = winston.format.combine(
  winston.format.align(),
  winston.format.timestamp({ format: 'YYYY-MM-DD hh:mm:ss.SSS A' }),
  winston.format.printf((info) => formatLine(info))
);

export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL ?? 'info',
  transports: [
    new winston.transports.Console({ format: consoleFormat }),
    new winston.transports.DailyRotateFile({
      filename: join(logDirectory, 'logger-%DATE%.log'),
      datePattern: 'YYYY-MM-DD',
      maxFiles: '14d',
      maxSize: '5m',
      level: process.env.LOG_LEVEL ?? 'info',
      format: fileFormat
    })
  ]
});

export class Logger {
  debug(data: object, message: string): void {
    logger.log({ ...data, level: 'debug', message });
  }

  info(data: object, message: string): void {
    logger.log({ ...data, level: 'info', message });
  }

  warn(data: object, message: string): void {
    logger.log({ ...data, level: 'warn', message });
  }

  error(data: object, message: string): void {
    logger.log({ ...data, level: 'error', message });
  }
}

export async function closeLogger(): Promise<void> {
  if (logger.writableEnded) return;
  logger.end();
  await once(logger, 'finish');
}

function formatLine(info: winston.Logform.TransformableInfo): string {
  const { timestamp, level, message, ...metadata } = info;
  const details = Object.keys(metadata).length > 0
    ? ` ${JSON.stringify(metadata)}`
    : '';
  return `[${timestamp}] ${level}: ${String(message)}${details}`;
}
