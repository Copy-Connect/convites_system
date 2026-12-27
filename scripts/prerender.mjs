// Monta as páginas públicas em HTML pronto, com robots.txt e sitemap.xml, para o Google ler sem depender de JavaScript.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

/** Usa o site já compilado em `site` e o mesmo código compilado para o servidor em `server`; escreve em `pages`. */
export async function prerender({ site, server, pages, origin }) {
  const manifestFile = join(site, '.vite/ssr-manifest.json');
  const manifest = JSON.parse(readFileSync(manifestFile, 'utf8'));
  const shell = readFileSync(join(site, 'index.html'), 'utf8');
  const { getAppSections, publicPaths, renderPage } = await import(pathToFileURL(join(server, 'prerender.js')).href);
  const seen = { title: new Map(), description: new Map() };

  rmSync(pages, { recursive: true, force: true });
  for (const path of publicPaths) {
    const page = await renderPage(path, origin);
    for (const field of ['title', 'description']) {
      if (seen[field].has(page[field])) {
        throw new Error(`${path} e ${seen[field].get(page[field])} têm o mesmo texto em ${field}`);
      }
      seen[field].set(page[field], path);
    }

    // Os estilos da página entram no HTML: sem isso ela apareceria sem formatação por um instante.
    const files = [...new Set(page.modules.flatMap((module) => manifest[module] ?? []))].filter((file) => !shell.includes(file));
    const links = files.flatMap((file) =>
      file.endsWith('.css') ? `<link rel="stylesheet" href="${file}"/>` : file.endsWith('.js') ? `<link rel="modulepreload" crossorigin href="${file}"/>` : [],
    );
    // Depois do estilo geral, na mesma ordem em que o navegador os carregaria.
    const html = fill(shell, page, page.head).replace('</head>', () => `  ${links.join('\n    ')}\n  </head>`).replace('<div id="app"></div>', () => `<div id="app" data-page="${path}">${page.html}</div>`);
    checkFiles(html, site, path);
    write(join(pages, path === '/' ? 'index.html' : `${path.slice(1)}.html`), html);
  }

  // O link do convite aparece com este cartão no WhatsApp. Sem nome nem endereço: o link pode ser repassado.
  const invite = { title: 'Você recebeu um convite de aniversário!', description: 'Toque para abrir, ver os detalhes da festa e confirmar a sua presença.' };
  write(
    join(pages, '_convite.html'),
    fill(
      shell,
      invite,
      `<meta property="og:type" content="website"/><meta property="og:site_name" content="ConviPlay"/><meta property="og:title" content="${invite.title}"/><meta property="og:description" content="${invite.description}"/><meta property="og:image" content="${origin}/compartilhar/convite.jpg"/><meta property="og:image:width" content="1200"/><meta property="og:image:height" content="630"/>`,
    ),
  );
  write(join(pages, 'telas.json'), JSON.stringify(getAppSections()));

  write(join(site, 'robots.txt'), `User-agent: *\nDisallow: /api/\n\nSitemap: ${origin}/sitemap.xml\n`);
  write(
    join(site, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${publicPaths.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join('\n')}\n</urlset>\n`,
  );
  rmSync(dirname(manifestFile), { recursive: true, force: true });
  return publicPaths.length;
}

function fill(shell, { title, description }, head) {
  const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  return shell
    .replace(/<title>.*<\/title>/, () => `<title>${escape(title)}</title>\n    ${head}`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, start) => start + escape(description));
}

function write(file, content) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
}

/** Um arquivo citado na página e ausente do pacote deixaria imagem ou estilo quebrado no ar. */
function checkFiles(html, site, path) {
  for (const [, file] of html.matchAll(/(\/(?:assets|compartilhar)\/[^"')\s&<]+)/g)) {
    if (!existsSync(join(site, decodeURI(file)))) {
      throw new Error(`${path} usa ${file}, que não está no pacote`);
    }
  }
}
