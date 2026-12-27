import type { NestExpressApplication } from '@nestjs/platform-express';
import * as express from 'express';
import { existsSync, readdirSync, readFileSync } from 'fs';
import { join } from 'path';
import { readSessionCookie } from './auth/session-cookie';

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
  app.use(express.static(folder, { index: false, redirect: false, maxAge: '1h' }));

  const { pages, sections, invite } = readPages(join(__dirname, 'pages'));
  app.use((request: express.Request, response: express.Response, next: express.NextFunction) => {
    if (!['GET', 'HEAD'].includes(request.method) || NOT_A_PAGE.test(request.path)) {
      return next();
    }
    response.set('Cache-Control', 'no-cache');

    // Páginas públicas: já vêm escritas, para o Google ler.
    const path = request.path.replace(/\/+$/, '') || '/';
    const ready = pages.get(path);
    if (ready) {
      if (path !== request.path) {
        return response.redirect(301, path + request.originalUrl.slice(request.path.length));
      }
      if (path === '/') {
        response.vary('Cookie');
        if (readSessionCookie(request)) {
          return response.redirect(302, '/inicio');
        }
      }
      return response.type('html').send(ready);
    }

    // As telas da conta e os convites existem só no navegador e ficam fora da busca. O resto não existe.
    response.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
    const section = path.split('/')[1];
    if (section === 'i') {
      return response.type('html').send(invite);
    }
    response.status(sections.has(section) ? 200 : 404).sendFile(page);
  });
}

/** Páginas montadas no empacotamento (scripts/prerender.mjs). */
function readPages(folder: string) {
  const read = (file: string) => readFileSync(join(folder, file), 'utf8');
  const files = readdirSync(folder, { recursive: true, encoding: 'utf8' }).filter((file) => file.endsWith('.html') && !file.startsWith('_'));
  return {
    pages: new Map(files.map((file) => [file === 'index.html' ? '/' : `/${file.replace(/\\/g, '/').slice(0, -5)}`, read(file)])),
    sections: new Set<string>(JSON.parse(read('telas.json'))),
    invite: read('_convite.html'),
  };
}
