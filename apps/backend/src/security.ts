import type { NestExpressApplication } from '@nestjs/platform-express';
import type { NextFunction, Request, Response } from 'express';
import rateLimit, { type Options } from 'express-rate-limit';
import helmet from 'helmet';

const MINUTE = 60_000;
const NOTIFICATION_PATHS = ['/api/payments/pagbank/notify', '/api/payments/mercadopago/notify'];
const READ_METHODS = ['GET', 'HEAD', 'OPTIONS'];

/** Diz ao navegador o que a página pode carregar: um código estranho que apareça nela não roda nem envia dados. */
const CONTENT_SECURITY_POLICY = {
  defaultSrc: ["'self'"],
  scriptSrc: ["'self'", 'https://assets.pagseguro.com.br/checkout-sdk-js/rc/dist/browser/pagseguro.min.js'], // embaralha o cartão
  scriptSrcAttr: ["'none'"],
  styleSrc: ["'self'", "'unsafe-inline'"], // os botões em SVG e os temas usam estilos no próprio elemento
  imgSrc: ["'self'", 'data:', 'blob:'],
  mediaSrc: ["'self'", 'data:', 'blob:'],
  fontSrc: ["'self'", 'data:'],
  connectSrc: ["'self'"],
  frameSrc: ['https://www.google.com', 'https://maps.google.com'], // mapa do convite
  frameAncestors: ["'self'"],
  objectSrc: ["'none'"],
  baseUri: ["'self'"],
  formAction: ["'self'"],
};

export function protectBrowser(app: NestExpressApplication) {
  app.use(
    helmet({
      contentSecurityPolicy: { useDefaults: false, directives: CONTENT_SECURITY_POLICY },
      strictTransportSecurity: { maxAge: 31_536_000, includeSubDomains: true },
    }),
  );

  app.use((request: Request, response: Response, next: NextFunction) => {
    response.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()');

    if (request.path.startsWith('/api')) {
      // Respostas com dados de pessoas não ficam guardadas no caminho.
      response.set('Cache-Control', 'no-store');
    } else if (/^\/(i|orders|checkout)(\/|$)/.test(request.path)) {
      // O convite tem nome de criança e endereço: não deve aparecer no Google.
      response.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
    }

    // Outro site não pode agir em nome de quem está com a conta aberta. Os avisos de pagamento vêm de um servidor.
    const fromAnotherSite = ['cross-site', 'same-site'].includes(String(request.headers['sec-fetch-site']));
    if (fromAnotherSite && !READ_METHODS.includes(request.method) && !NOTIFICATION_PATHS.includes(request.path)) {
      response.status(403).json({ statusCode: 403, message: 'Pedido recusado por segurança' });
      return;
    }

    next();
  });
}

function limit(minutes: number, max: number, options: Partial<Options> = {}) {
  return rateLimit({
    windowMs: minutes * MINUTE,
    limit: max,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { statusCode: 429, message: 'Muitas tentativas seguidas. Espere alguns minutos e tente de novo.' },
    ...options,
  });
}

/** Freia robôs que tentam adivinhar senhas, criar contas em massa, lotar um convite ou derrubar o site. */
export function protectFromRobots(app: NestExpressApplication) {
  const reading = (request: Request) => READ_METHODS.includes(request.method);
  const email = (request: Request) => String(request.body?.email ?? '').trim().toLowerCase();

  app.use('/api', limit(5, 900));
  // Por pessoa, para o erro de uma não bloquear as outras da mesma rede; e por rede, para quem testa muitos e-mails.
  app.use('/api/auth/login', limit(15, 10, { skipSuccessfulRequests: true, keyGenerator: (request) => `${request.ip}|${email(request)}` }));
  app.use('/api/auth/login', limit(15, 100, { skipSuccessfulRequests: true }));
  // Muitos aparelhos atacando a mesma conta.
  app.use('/api/auth/login', limit(60, 50, { skipSuccessfulRequests: true, keyGenerator: email }));
  app.use('/api/auth/register', limit(60, 40));
  app.use('/api/auth/password', limit(15, 10));
  // Cada pedido pode virar um e-mail; os links, quem tenta adivinhar.
  app.use(['/api/auth/recovery', '/api/auth/email'], limit(15, 30));
  app.use(['/api/auth/recovery', '/api/auth/email/resend'], limit(60, 10, { skip: (request) => !email(request), keyGenerator: email }));
  app.use(['/api/payments/pix', '/api/payments/card', '/api/payments/checkout'], limit(15, 60));
  app.use('/api/theme-requests', limit(60, 60, { skip: reading }));
  app.use('/api/orders', limit(60, 200, { skip: reading }));
  app.use('/api/public', limit(10, 300, { skip: reading }));
}
