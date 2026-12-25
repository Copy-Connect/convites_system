<template>
  <div class="layout">
    <header class="bar">
      <div class="bar-inner">
        <RouterLink class="brand" :to="{ name: 'dashboard' }">
          <img :src="stickers['aranha-agachado']" alt="" />
          <strong>Convites Premium</strong>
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

        <button class="logout" type="button" @click="logout">
          <span class="who">{{ auth.firstName || 'Minha conta' }}</span>
          <AppIcon name="logout" />
          Sair
        </button>
      </div>
    </header>

    <main class="content">
      <RouterView v-slot="{ Component, route: current }">
        <Transition name="page" mode="out-in">
          <component :is="Component" :key="current.path" />
        </Transition>
      </RouterView>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import AppIcon from '@/components/AppIcon.vue';
import { useAuthStore } from '@/stores/auth';
import { stickers } from '@/utils/artwork';

const items = [
  { name: 'dashboard', label: 'Início', icon: 'home' },
  { name: 'orders-index', label: 'Convites', icon: 'invites' },
  { name: 'themes', label: 'Temas', icon: 'themes' },
] as const;

const router = useRouter();
const route = useRoute();
const auth = useAuthStore();

const section = computed(() => {
  const name = String(route.name || '');
  return name.startsWith('orders-') && name !== 'orders-new' ? 'orders-index' : name;
});

async function logout() {
  auth.logout();
  await router.replace({ name: 'login' });
}
</script>

<style scoped>
.layout { min-height: 100dvh; overflow-x: clip; background: var(--grape-50); }
.bar { position: sticky; z-index: 20; top: 0; color: #fff; background: var(--grape-900); }
.bar-inner { display: flex; align-items: center; gap: 28px; width: min(1240px, 100%); min-height: 72px; margin: 0 auto; padding: 0 24px; }
.brand { display: flex; align-items: center; gap: 10px; font-family: var(--font-display); font-size: 1.25rem; }
.brand strong { font-weight: 400; white-space: nowrap; }
.brand img { width: 42px; transition: transform 300ms var(--spring); }
.brand:hover img { transform: rotate(-12deg) scale(1.12); }

.nav { display: flex; flex: 1; align-items: center; gap: 6px; }
.nav a { display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 15px; border-radius: 13px; font-weight: 650; color: #dccbf8; transition: background 150ms ease, color 150ms ease; }
.nav a:hover { color: #fff; background: var(--grape-700); }
.nav a.current { color: var(--ink); background: #fff; }
.nav a.create { margin-left: auto; font-weight: 750; color: var(--ink); background: var(--pumpkin); }
.nav a.create:hover { background: #ff9c50; }

.logout { display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 4px; font-weight: 650; color: #dccbf8; }
.logout:hover { color: #fff; }
.who { max-width: 14ch; margin-right: 6px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #fff; }

.content { width: min(1240px, 100%); margin: 0 auto; padding: 32px 24px 70px; }

@media (max-width: 860px) {
  .bar-inner { justify-content: space-between; min-height: 60px; padding: 0 16px; }
  .who { display: none; }
  .content { padding: 20px 16px calc(116px + env(safe-area-inset-bottom)); }

  /* No celular a navegação fica ao alcance do polegar. */
  .nav { position: fixed; z-index: 20; inset: auto 0 0; justify-content: space-around; gap: 2px; padding: 8px 8px calc(8px + env(safe-area-inset-bottom)); background: var(--grape-900); }
  .nav a { flex: 1; flex-direction: column; justify-content: center; gap: 2px; min-height: 54px; padding: 0 4px; font-size: 0.8rem; white-space: nowrap; }
  .nav a.create { margin: 0; }
}
</style>
