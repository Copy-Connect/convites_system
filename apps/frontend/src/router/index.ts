import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';
import { setSessionExpiredHandler } from '@/services/ApiClient';
import { useAuthStore } from '@/stores/auth.store';

const routes: RouteRecordRaw[] = [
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
      { path: '', name: 'dashboard', component: () => import('@/pages/Dashboard.vue') },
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
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: (_to, _from, saved) => saved ?? { top: 0 },
});

router.beforeEach((to) => {
  const auth = useAuthStore();

  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return { name: 'login', query: { redirect: to.fullPath } };
  }
  if (to.meta.requiresAdmin && !auth.user?.isAdmin) {
    return { name: 'dashboard' };
  }
});

setSessionExpiredHandler(() => {
  useAuthStore().setUser(null);
  const current = router.currentRoute.value;
  if (current.meta.requiresAuth) {
    router.replace({ name: 'login', query: { redirect: current.fullPath } });
  }
});

export default router;
