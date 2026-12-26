import type { NestExpressApplication } from '@nestjs/platform-express';
import rateLimit, { type Options } from 'express-rate-limit';

const MINUTE = 60_000;

function limit(minutes: number, max: number, options: Partial<Options> = {}) {
  return rateLimit({
    windowMs: minutes * MINUTE,
    limit: max,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    skip: (request) => request.method !== 'POST',
    message: { statusCode: 429, message: 'Muitas tentativas seguidas. Espere alguns minutos e tente de novo.' },
    ...options,
  });
}

/** Freia robôs que tentam adivinhar senhas, criar contas em massa ou lotar um convite. */
export function protectFromRobots(app: NestExpressApplication) {
  app.use(
    '/api/auth/login',
    limit(15, 20, {
      skipSuccessfulRequests: true,
      // Inclui o e-mail para o erro de uma pessoa não bloquear as outras da mesma rede.
      keyGenerator: (request) => `${request.ip}|${String(request.body?.email ?? '').trim().toLowerCase()}`,
    }),
  );
  app.use('/api/auth/register', limit(60, 60));
  app.use('/api/public', limit(10, 300));
}
