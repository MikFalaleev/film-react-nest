import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'node:path';
import { FilmsController } from './films/films.controller';
import { FilmsService } from './films/films.service';
import { DevLogger } from './logger/dev.logger';
import { OrderController } from './order/order.controller';
import { OrderService } from './order/order.service';
import { RepositoryModule } from './repository/repository.module';
import { JsonLogger } from './logger/json.logger';
import { TskvLogger } from './logger/tskv.logger';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, cache: true }),
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'public', 'content', 'afisha'),
      serveRoot: '/content/afisha',
    }),
    RepositoryModule,
  ],
  controllers: [FilmsController, OrderController],
  providers: [FilmsService, OrderService, DevLogger, JsonLogger, TskvLogger],
})
export class AppModule {}
