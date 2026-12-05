import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DevLogger } from './logger/dev.logger';
import { JsonLogger } from './logger/json.logger';
import { TskvLogger } from './logger/tskv.logger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  const config = app.get(ConfigService);
  const port = Number(config.get<string>('PORT', '3000'));

  switch (config.get<string>('LOG_FORMAT')) {
    case 'json':
      app.useLogger(app.get(JsonLogger));
      break;
    case 'tskv':
      app.useLogger(app.get(TskvLogger));
      break;
    default:
      app.useLogger(app.get(DevLogger));
  }

  app.setGlobalPrefix('api/afisha');
  app.enableCors();
  app.enableShutdownHooks();

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      exceptionFactory: () =>
        new BadRequestException({
          error: 'Некорректные данные запроса',
        }),
    }),
  );

  await app.listen(port);
}

bootstrap();
