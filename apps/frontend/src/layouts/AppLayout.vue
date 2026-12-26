<template>
  <div class="layout">
    <header class="bar">
      <div class="bar-inner">
        <RouterLink class="brand" :to="{ name: 'dashboard' }">
          <BrandLogo />
        </RouterLink>

        <nav class="nav" aria-label="Principal">
          <RouterLink
            v-for="item in items"
            :key="item.name"
            :to="{ name: item.name }"
            :class="{ current: item.name === section }"
            :aria-current="item.name === section ? 'page' : undefined"
          >
            <AppIcon :name="item.icon" />
            <span>{{ item.label }}</span>
          </RouterLink>
          <RouterLink class="create" :to="{ name: 'orders-new' }">
            <AppIcon name="plus" />
            <span>Criar convite</span>
          </RouterLink>
        </nav>

        <div class="account">
          <RouterLink class="who" :to="{ name: 'account' }">{{ auth.firstName || 'Minha conta' }}</RouterLink>
          <button class="logout" type="button" @click="logout">
            <AppIcon name="logout" />
            Sair
          </button>
        </div>
      </div>
    </header>

    <main class="content">
      <RouterView v-slot="{ Component, route: current }">
        <Transition name="page" mode="out-in">
          <component :is="Component" :key="current.path" />
        </Transition>
      </RouterView>
    </main>

    <SiteFooter :class="{ 'over-stage': section === 'themes' }" />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import AppIcon from '@/components/AppIcon.vue';
import BrandLogo from '@/components/BrandLogo.vue';
import SiteFooter from '@/components/SiteFooter.vue';
import { useAuthStore } from '@/stores/auth';

const items = [
  { name: 'dashboard', label: 'Início', icon: 'home' },
  { name: 'orders-index', label: 'Convites', icon: 'invites' },
  { name: 'themes', label: 'Temas', icon: 'themes' },
  { name: 'theme-requests', label: 'Pedidos', icon: 'wish' },
] as const;

const router = useRouter();
const route = useRoute();
const auth = useAuthStore();

const section = computed(() => {
  const name = String(route.name || '');
  if (name === 'theme-requests-admin') {
    return 'theme-requests';
  }
  return name.startsWith('orders-') && name !== 'orders-new' ? 'orders-index' : name;
});

// Confere se a sessão ainda vale e atualiza os dados da conta.
onMounted(() => auth.refresh().catch(() => undefined));

async function logout() {
  await auth.logout();
  await router.replace({ name: 'login' });
}
</script>

<style scoped>
.layout { min-height: 100dvh; overflow-x: clip; background: var(--grape-50); }
.bar { position: sticky; z-index: 20; top: 0; color: #fff; background: var(--grape-900); }
.bar-inner { display: flex; align-items: center; gap: 28px; width: min(1240px, 100%); min-height: 72px; margin: 0 auto; padding: 0 24px; }
.brand { flex: none; padding: 6px 0; transition: transform 300ms var(--spring); }
.brand:hover { transform: rotate(-2deg) scale(1.05); }

.nav { display: flex; flex: 1; align-items: center; gap: 6px; }
.nav a { display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 15px; border-radius: 13px; font-weight: 650; color: #dcd0fb; transition: background 150ms ease, color 150ms ease; }
.nav a:hover { color: #fff; background: var(--grape-700); }
.nav a.current { color: var(--ink); background: #fff; }
.nav a.create { margin-left: auto; font-weight: 750; color: var(--ink); background: var(--pumpkin); }
.nav a.create:hover { background: #ffa14b; }

.account { display: flex; align-items: center; gap: 16px; }
.logout { display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 4px; font-weight: 650; color: #dcd0fb; }
.logout:hover { color: #fff; }

.who { max-width: 14ch; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 650; color: #fff; }
.who:hover { text-decoration: underline; text-underline-offset: 4px; }

.content { width: min(1240px, 100%); margin: 0 auto; padding: 32px 24px 70px; }

@media (max-width: 860px) {
  /* A navegação de baixo fica dentro do topo: com ele preso à tela, o iPhone move as duas durante a rolagem. */
  .bar { position: static; }
  .bar-inner { justify-content: space-between; min-height: 60px; padding: 0 16px; }
  .brand { --logo-height: 34px; }
  .content { padding: 20px 16px 48px; }
  /* A navegação fixa e, em Temas, a prévia não podem cobrir o fim da página. */
  .site-footer { padding-bottom: calc(100px + env(safe-area-inset-bottom)); }
  .site-footer.over-stage { padding-bottom: calc(290px + env(safe-area-inset-bottom)); }

  /* No celular a navegação fica ao alcance do polegar. */
  .nav { position: fixed; z-index: 20; inset: auto 0 0; justify-content: space-around; gap: 2px; padding: 8px 8px calc(8px + env(safe-area-inset-bottom)); background: var(--grape-900); }
  .typing .nav { display: none; }
  .nav a { flex: 1; flex-direction: column; justify-content: center; gap: 2px; min-height: 54px; padding: 0 4px; font-size: 0.8rem; white-space: nowrap; }
  .nav a.create { margin: 0; }
}
</style>
