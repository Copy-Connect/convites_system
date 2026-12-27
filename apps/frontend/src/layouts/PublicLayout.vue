<template>
  <div class="public">
    <header class="top">
      <div class="top-inner">
        <RouterLink class="brand" to="/"><BrandLogo /></RouterLink>
        <nav aria-label="Principal">
          <RouterLink to="/convites">Temas</RouterLink>
          <RouterLink class="wide" to="/como-fazer-convite-digital">Como fazer</RouterLink>
          <RouterLink class="wide" to="/frases-para-convite-de-aniversario">Frases</RouterLink>
          <RouterLink class="enter" :to="{ name: 'login' }">Entrar</RouterLink>
        </nav>
      </div>
    </header>
    <main><RouterView :key="route.path" /></main>
    <SiteFooter :faq="route.name === 'home'" site-links />
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';
import BrandLogo from '@/components/BrandLogo.vue';
import SiteFooter from '@/components/SiteFooter.vue';

const route = useRoute();
</script>

<style scoped>
.public { min-height: 100dvh; overflow-x: clip; background: var(--grape-50); }
.top { color: #fff; background: var(--grape-900); }
.top-inner { display: flex; align-items: center; justify-content: space-between; gap: 16px; width: min(1240px, 100%); min-height: 72px; margin: 0 auto; padding: 0 24px; }
.brand { flex: none; padding: 6px 0; }
nav { display: flex; align-items: center; gap: 4px; }
nav a { display: flex; align-items: center; min-height: 44px; padding: 0 14px; border-radius: 13px; font-weight: 650; color: #dcd0fb; }
nav a:hover { color: #fff; background: var(--grape-700); }
nav .enter { margin-left: 6px; color: var(--ink); background: #fff; }
nav .enter:hover { color: var(--ink); background: var(--grape-100); }

@media (max-width: 700px) {
  .top-inner { min-height: 60px; padding: 0 16px; }
  .brand { --logo-height: 32px; }
  .wide { display: none; }
}
</style>
