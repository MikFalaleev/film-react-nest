import { Injectable, LoggerService } from '@nestjs/common';
import { inspect } from 'node:util';

@Injectable()
export class TskvLogger implements LoggerService {
  log(message: unknown, ...details: unknown[]): void {
    console.log(this.format('log', message, details));
  }

  error(message: unknown, ...details: unknown[]): void {
    console.error(this.format('error', message, details));
  }

  warn(message: unknown, ...details: unknown[]): void {
    console.warn(this.format('warn', message, details));
  }

  debug(message: unknown, ...details: unknown[]): void {
    console.debug(this.format('debug', message, details));
  }

  verbose(message: unknown, ...details: unknown[]): void {
    console.log(this.format('verbose', message, details));
  }

  fatal(message: unknown, ...details: unknown[]): void {
    console.error(this.format('fatal', message, details));
  }

  private format(level: string, message: unknown, details: unknown[]): string {
    const fields = {
      timestamp: new Date().toISOString(),
      level,
      message,
      ...(details.length > 0 ? { details } : {}),
    };

    return Object.entries(fields)
      .map(([key, value]) => `${key}=${this.escape(value)}`)
      .join('\t');
  }

  private escape(value: unknown): string {
    const text =
      typeof value === 'string' ? value : inspect(value, { colors: false });

    return text
      .replace(/\\/g, '\\\\')
      .replace(/\t/g, '\\t')
      .replace(/\r/g, '\\r')
      .replace(/\n/g, '\\n');
  }
}
