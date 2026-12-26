import type { NestExpressApplication } from '@nestjs/platform-express';
import * as express from 'express';
import { existsSync } from 'fs';
import { join } from 'path';

// Um arquivo ou endereço da API que não existe deve responder 404, e não a página do site.
const NOT_A_PAGE = /^\/(api|assets)(\/|$)/;

/** No pacote de produção, o site fica ao lado do servidor. No desenvolvimento, quem o entrega é o Vite. */
export function serveWebsite(app: NestExpressApplication) {
  const folder = join(__dirname, 'public');
  const page = join(folder, 'index.html');
  if (!existsSync(page)) {
    return;
  }

  // Um endereço só: a sessão aberta no endereço principal não vale em www.
  const site = new URL(process.env.BASE_URL || 'http://localhost');
  app.use((request: express.Request, response: express.Response, next: express.NextFunction) => {
    if (request.hostname === `www.${site.hostname}` && ['GET', 'HEAD'].includes(request.method)) {
      return response.redirect(301, `${site.origin}${request.originalUrl}`);
    }
    next();
  });

  // Os nomes em /assets mudam quando o conteúdo muda, então podem ficar guardados no aparelho.
  app.use('/assets', express.static(join(folder, 'assets'), { immutable: true, maxAge: '1y' }));
  app.use(express.static(folder, { index: false, maxAge: '1h' }));

  // Os endereços das telas (/orders, /i/...) existem só no navegador: todos recebem a mesma página.
  app.use((request: express.Request, response: express.Response, next: express.NextFunction) => {
    if (!['GET', 'HEAD'].includes(request.method) || NOT_A_PAGE.test(request.path)) {
      return next();
    }
    response.set('Cache-Control', 'no-cache').sendFile(page);
  });
}
