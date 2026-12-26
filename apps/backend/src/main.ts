import './env';
import 'reflect-metadata';
import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { json } from 'express';
import { AppModule } from './app.module';
import { runMigrations } from './prisma/migrate';
import { protectBrowser, protectFromRobots } from './security';
import { serveWebsite } from './website';

async function bootstrap() {
  await runMigrations();

  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.set('trust proxy', Number(process.env.TRUST_PROXY ?? 1));
  protectBrowser(app);
  // Só o convite novo é grande, porque leva a foto.
  app.use('/api/orders', json({ limit: '6mb' }));
  app.useBodyParser('json', { limit: '200kb' });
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
