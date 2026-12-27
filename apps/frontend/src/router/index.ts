import { createRouter, type RouteLocationNormalized, type RouteRecordRaw, type RouterHistory } from 'vue-router';
import { setSessionExpiredHandler } from '@/services/ApiClient';
import { findGroup, findTheme } from '@/site/content';
import { useAuthStore } from '@/stores/auth.store';
import { updateHead } from '@/utils/head';

const notFound = (to: RouteLocationNormalized) => ({ name: 'not-found', params: { path: to.path.split('/').filter(Boolean) }, replace: true });

const routes: RouteRecordRaw[] = [
  {
    // Páginas públicas, lidas pelo Google. Uma página nova também entra em site/meta.ts.
    path: '/',
    component: () => import('@/layouts/PublicLayout.vue'),
    children: [
      { path: '', name: 'home', component: () => import('@/pages/site/Home.vue') },
      { path: 'convites', name: 'catalog', component: () => import('@/pages/site/Catalog.vue') },
      {
        path: 'convites/:group',
        name: 'theme-group',
        component: () => import('@/pages/site/ThemeGroup.vue'),
        beforeEnter: (to) => (findGroup(to.params.group) ? true : notFound(to)),
      },
      {
        path: 'convites/:group/:theme',
        name: 'theme-page',
        component: () => import('@/pages/site/ThemePage.vue'),
        beforeEnter: (to) => (findTheme(findGroup(to.params.group), to.params.theme) ? true : notFound(to)),
      },
      { path: 'frases-para-convite-de-aniversario', name: 'phrases', component: () => import('@/pages/site/Phrases.vue') },
      { path: 'como-fazer-convite-digital', name: 'how-to', component: () => import('@/pages/site/HowTo.vue') },
    ],
  },
  { path: '/login', name: 'login', component: () => import('@/pages/Login.vue') },
  { path: '/register', name: 'register', component: () => import('@/pages/Register.vue') },
  { path: '/confirmar-email', name: 'confirm-email', component: () => import('@/pages/ConfirmEmail.vue') },
  { path: '/esqueci-senha', name: 'forgot-password', component: () => import('@/pages/ForgotPassword.vue') },
  { path: '/nova-senha', name: 'reset-password', component: () => import('@/pages/ResetPassword.vue') },
  {
    path: '/pagseguro/return',
    name: 'pagseguro-return',
    component: () => import('@/pages/PagSeguroReturn.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/pagamento/retorno',
    name: 'payment-return',
    component: () => import('@/pages/PagSeguroReturn.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/i/:slug',
    name: 'public-invite',
    component: () => import('@/pages/orders/PreviewInvite.vue'),
  },
  {
    path: '/i/:slug/map',
    name: 'public-invite-map',
    component: () => import('@/pages/orders/PreviewMap.vue'),
  },
  {
    path: '/orders/:id/preview',
    name: 'orders-invite-preview',
    component: () => import('@/pages/orders/PreviewInvite.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/orders/:id/preview/map',
    name: 'orders-invite-map',
    component: () => import('@/pages/orders/PreviewMap.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/',
    component: () => import('@/layouts/AppLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      { path: 'inicio', name: 'dashboard', component: () => import('@/pages/Dashboard.vue') },
      { path: 'temas', name: 'themes', component: () => import('@/pages/Themes.vue') },
      { path: 'pedidos', name: 'theme-requests', component: () => import('@/pages/ThemeRequests.vue') },
      {
        path: 'pedidos/equipe',
        name: 'theme-requests-admin',
        component: () => import('@/pages/ThemeRequestsAdmin.vue'),
        meta: { requiresAdmin: true },
      },
      { path: 'conta', name: 'account', component: () => import('@/pages/Account.vue') },
      {
        path: 'orders',
        name: 'orders-index',
        component: () => import('@/pages/orders/Index.vue'),
      },
      {
        path: 'orders/new',
        name: 'orders-new',
        component: () => import('@/pages/orders/NewOrder.vue'),
      },
      {
        path: 'orders/:id',
        name: 'orders-show',
        component: () => import('@/pages/orders/Show.vue'),
      },
      {
        path: 'checkout/:id',
        name: 'orders-checkout',
        component: () => import('@/pages/orders/Checkout.vue'),
      },
    ],
  },
  { path: '/:path(.*)*', name: 'not-found', component: () => import('@/pages/NotFound.vue') },
];

/** O histórico muda conforme o lugar: no navegador, a barra de endereço; no empacotamento, a memória. */
export function createAppRouter(history: RouterHistory) {
  const router = createRouter({
    history,
    routes,
    scrollBehavior: (to, _from, saved) => saved ?? (to.hash ? { el: to.hash } : { top: 0 }),
  });

  router.beforeEach((to) => {
    const auth = useAuthStore();

    if (to.name === 'home' && auth.isAuthenticated) {
      return { name: 'dashboard' };
    }
    if (to.meta.requiresAuth && !auth.isAuthenticated) {
      // Quem toca em "Criar convite" sem ter entrado quase sempre é novo aqui.
      return { name: to.name === 'orders-new' ? 'register' : 'login', query: { redirect: to.fullPath } };
    }
    if (to.meta.requiresAdmin && !auth.user?.isAdmin) {
      return { name: 'dashboard' };
    }
  });

  router.afterEach((to, _from, failure) => {
    if (!failure) {
      updateHead(to);
    }
  });

  setSessionExpiredHandler(() => {
    useAuthStore().setUser(null);
    const current = router.currentRoute.value;
    if (current.meta.requiresAuth) {
      router.replace({ name: 'login', query: { redirect: current.fullPath } });
    }
  });

  return router;
}
