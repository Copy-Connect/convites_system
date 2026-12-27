import type { RouteLocationNormalizedLoaded } from 'vue-router';
import { findGroup, findTheme, siteGroups } from './content';
import { themeTexts } from './themeTexts';

export type Crumb = { name: string; path: string };
export type PageMeta = {
  title: string;
  description: string;
  /** Imagem que aparece quando alguém compartilha o link. */
  image: string;
  crumbs: Crumb[];
  article?: boolean;
};

export const SITE_NAME = 'ConviPlay';
const COVER = '/compartilhar/conviplay.jpg';
const HOME: Crumb = { name: 'Início', path: '/' };
const CATALOG: Crumb = { name: 'Temas de convite', path: '/convites' };

const fixed: Record<string, PageMeta> = {
  home: {
    title: 'Convite de aniversário digital para WhatsApp | ConviPlay',
    description: 'Crie um convite de aniversário digital com música, foto, mapa e confirmação de presença. Veja a prévia antes de pagar e envie pelo WhatsApp.',
    image: COVER,
    crumbs: [],
  },
  catalog: {
    title: 'Temas de convite de aniversário digital | ConviPlay',
    description: 'Escolha entre temas de convite digital de aniversário: engraçados para adultos, evangélicos com versículo e infantis com histórias da Bíblia.',
    image: COVER,
    crumbs: [HOME, CATALOG],
  },
  phrases: {
    title: 'Frases para convite de aniversário: ideias prontas | ConviPlay',
    description: 'Frases prontas para convite de aniversário infantil, adulto, engraçado e evangélico, além de mensagens para enviar pelo WhatsApp e pedir confirmação.',
    image: COVER,
    crumbs: [HOME, { name: 'Frases para convite de aniversário', path: '/frases-para-convite-de-aniversario' }],
    article: true,
  },
  'how-to': {
    title: 'Como fazer convite de aniversário digital | ConviPlay',
    description: 'O que escrever, quando enviar e como pedir confirmação de presença: passo a passo para fazer um convite de aniversário digital e mandar pelo WhatsApp.',
    image: COVER,
    crumbs: [HOME, { name: 'Como fazer convite digital', path: '/como-fazer-convite-digital' }],
    article: true,
  },
};

/** Título e descrição de uma página pública. As telas de dentro da conta não têm e ficam fora do Google. */
export function getPageMeta(route: Pick<RouteLocationNormalizedLoaded, 'name' | 'params'>): PageMeta | undefined {
  const group = findGroup(route.params.group);
  if (route.name === 'theme-group' && group) {
    return {
      title: group.title,
      description: group.description,
      image: `/compartilhar/${group.themes[0].slug}.jpg`,
      crumbs: [HOME, CATALOG, { name: group.label, path: `/convites/${group.id}` }],
    };
  }

  const theme = findTheme(group, route.params.theme);
  if (route.name === 'theme-page' && group && theme) {
    const text = themeTexts[theme.slug];
    return {
      title: `${text.title} | ${SITE_NAME}`,
      description: shorten(text.about),
      image: `/compartilhar/${theme.slug}.jpg`,
      crumbs: [HOME, CATALOG, { name: group.label, path: `/convites/${group.id}` }, { name: theme.name, path: `/convites/${group.id}/${theme.slug}` }],
    };
  }

  return fixed[String(route.name)];
}

/** Endereços de todas as páginas públicas: viram HTML pronto no pacote e entram no sitemap. */
export const publicPaths = [
  '/',
  '/convites',
  ...siteGroups.flatMap((group) => [`/convites/${group.id}`, ...group.themes.map((theme) => `/convites/${group.id}/${theme.slug}`)]),
  '/frases-para-convite-de-aniversario',
  '/como-fazer-convite-digital',
];

/** O Google corta a descrição perto de 160 letras; aqui ela termina em uma palavra inteira. */
function shorten(text: string) {
  return text.length <= 158 ? text : `${text.slice(0, 156).replace(/[\s,.:;]+\S*$/, '')}…`;
}
