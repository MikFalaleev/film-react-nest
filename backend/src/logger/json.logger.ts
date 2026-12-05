import { Injectable, LoggerService } from '@nestjs/common';

@Injectable()
export class JsonLogger implements LoggerService {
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
    return JSON.stringify(
      {
        timestamp: new Date().toISOString(),
        level,
        message,
        details,
      },
      (_key, value: unknown) =>
        value instanceof Error
          ? { name: value.name, message: value.message, stack: value.stack }
          : value,
    );
  }
}
