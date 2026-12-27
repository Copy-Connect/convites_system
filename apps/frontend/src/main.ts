import { createApp, createSSRApp } from 'vue';
import { createPinia, setActivePinia } from 'pinia';
import { createWebHistory } from 'vue-router';
import { createAppRouter } from './router';
import App from './App.vue';
import { getPageMeta } from './site/meta';
import { watchTyping } from './utils/typing';
import './assets/app.css';

watchTyping();

const pinia = createPinia();
setActivePinia(pinia);
const router = createAppRouter(createWebHistory());
const root = document.getElementById('app')!;

async function start() {
  await router.replace(window.location.pathname + window.location.search + window.location.hash);
  // A página pública já chega montada do servidor: o Vue só assume o que está na tela, sem redesenhar.
  const ready = root.dataset.page === router.currentRoute.value.path && getPageMeta(router.currentRoute.value);
  (ready ? createSSRApp : createApp)(App).use(pinia).use(router).mount(root);
}

void start();
