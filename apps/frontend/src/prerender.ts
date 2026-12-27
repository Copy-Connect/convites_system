import { createPinia, setActivePinia } from 'pinia';
import { createSSRApp } from 'vue';
import { createMemoryHistory } from 'vue-router';
import { renderToString } from 'vue/server-renderer';
import App from './App.vue';
import figtree from './assets/fonts/site/figtree.woff2?url';
import fredoka from './assets/fonts/site/fredoka.woff2?url';
import { createAppRouter } from './router';
import { getPageMeta, publicPaths, SITE_NAME } from './site/meta';
import { SUPPORT_EMAIL } from './utils/support';

export { publicPaths };

/** Primeira parte do endereço das telas que só existem no navegador (/login, /orders...). As demais não existem. */
export function getAppSections() {
  setActivePinia(createPinia());
  const sections = createAppRouter(createMemoryHistory())
    .getRoutes()
    .filter((route) => route.name && route.name !== 'not-found' && !getPageMeta({ name: route.name, params: {} }) && !route.path.startsWith('/convites'))
    .map((route) => route.path.split('/')[1]);
  return [...new Set(sections)];
}

/** Monta uma página pública em HTML, com o que vai no <head>. */
export async function renderPage(path: string, origin: string) {
  const pinia = createPinia();
  setActivePinia(pinia);
  const router = createAppRouter(createMemoryHistory());
  await router.push(path);
  const route = router.currentRoute.value;
  const meta = getPageMeta(route);
  if (!meta || route.path !== path) {
    throw new Error(`${path} não tem título e descrição em site/meta.ts`);
  }

  const context: { modules?: Set<string> } = {};
  const html = await renderToString(createSSRApp(App).use(pinia).use(router), context);
  return { html, head: buildHead(meta, path, origin), title: meta.title, description: meta.description, modules: [...(context.modules ?? [])] };
}

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function buildHead(meta: NonNullable<ReturnType<typeof getPageMeta>>, path: string, origin: string) {
  const url = origin + path;
  const organization = { '@type': 'Organization', '@id': `${origin}/#empresa`, name: SITE_NAME, url: `${origin}/`, logo: `${origin}/apple-touch-icon.png`, email: SUPPORT_EMAIL };
  const graph: object[] = [];
  if (path === '/') {
    graph.push(organization, { '@type': 'WebSite', '@id': `${origin}/#site`, name: SITE_NAME, url: `${origin}/`, inLanguage: 'pt-BR', publisher: { '@id': `${origin}/#empresa` } });
  }
  if (meta.crumbs.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: meta.crumbs.map((crumb, index) => ({ '@type': 'ListItem', position: index + 1, name: crumb.name, item: origin + crumb.path })),
    });
  }
  if (meta.article) {
    graph.push({ '@type': 'Article', headline: meta.crumbs[meta.crumbs.length - 1].name, description: meta.description, image: origin + meta.image, mainEntityOfPage: url, inLanguage: 'pt-BR', author: organization, publisher: organization });
  }

  return [
    ...[fredoka, figtree].map((font) => `<link rel="preload" href="${font}" as="font" type="font/woff2" crossorigin/>`),
    `<link rel="canonical" href="${url}"/>`,
    `<meta property="og:type" content="${meta.article ? 'article' : 'website'}"/>`,
    `<meta property="og:site_name" content="${SITE_NAME}"/>`,
    `<meta property="og:locale" content="pt_BR"/>`,
    `<meta property="og:title" content="${escape(meta.title)}"/>`,
    `<meta property="og:description" content="${escape(meta.description)}"/>`,
    `<meta property="og:url" content="${url}"/>`,
    `<meta property="og:image" content="${origin}${meta.image}"/>`,
    `<meta property="og:image:width" content="1200"/>`,
    `<meta property="og:image:height" content="630"/>`,
    `<meta name="twitter:card" content="summary_large_image"/>`,
    `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
}
