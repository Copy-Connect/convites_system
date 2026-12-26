import './env';
import 'reflect-metadata';
import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import helmet from 'helmet';
import { AppModule } from './app.module';
import { runMigrations } from './prisma/migrate';
import { protectFromRobots } from './rate-limit';
import { serveWebsite } from './website';

async function bootstrap() {
  await runMigrations();

  const production = process.env.NODE_ENV === 'production';
  // Em produção, site e API usam o mesmo endereço; no desenvolvimento, portas diferentes.
  const app = await NestFactory.create<NestExpressApplication>(AppModule, { cors: !production });

  app.set('trust proxy', Number(process.env.TRUST_PROXY ?? 1));
  app.use(helmet({ contentSecurityPolicy: false }));
  // A foto do aniversariante vem dentro do pedido.
  app.useBodyParser('json', { limit: '10mb' });
  protectFromRobots(app);
  serveWebsite(app);
  app.setGlobalPrefix('api');
  app.enableShutdownHooks();

  await app.listen(process.env.PORT || 3000);
}

bootstrap().catch((error: Error) => {
  new Logger('Início').error(`O servidor não iniciou. ${error.message}`);
  process.exit(1);
});
