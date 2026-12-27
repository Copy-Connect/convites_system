import type { RouteLocationNormalized } from 'vue-router';
import { getPageMeta, SITE_NAME } from '@/site/meta';

/** Título das telas que não são públicas. */
const titles: Record<string, string> = {
  login: 'Entrar',
  register: 'Criar conta',
  'confirm-email': 'Confirmar e-mail',
  'forgot-password': 'Esqueci minha senha',
  'reset-password': 'Nova senha',
  'public-invite': 'Convite de aniversário',
  'public-invite-map': 'Local da festa',
  dashboard: 'Início',
  themes: 'Temas',
  'theme-requests': 'Pedidos de tema',
  account: 'Minha conta',
  'orders-index': 'Meus convites',
  'orders-new': 'Novo convite',
  'orders-checkout': 'Pagamento',
  'not-found': 'Página não encontrada',
};

/** Troca o título e a descrição ao navegar sem recarregar. Na primeira abertura, eles já vêm no HTML. */
export function updateHead(route: RouteLocationNormalized) {
  if (typeof document === 'undefined') {
    return;
  }
  const meta = getPageMeta(route);
  const title = titles[String(route.name)];
  document.title = meta?.title ?? (title ? `${title} | ${SITE_NAME}` : SITE_NAME);
  if (meta) {
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `${location.origin}${route.path}`);
  }
}
