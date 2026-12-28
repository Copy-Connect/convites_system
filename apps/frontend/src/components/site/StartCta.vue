<template>
  <section class="cta">
    <h2 class="title-sm">{{ title }}</h2>
    <p>Montar e ver a prévia não custa nada. O convite completo sai por {{ INVITE_PRICE.label }}, em um pagamento só.</p>
    <RouterLink class="btn btn-primary" :to="{ name: 'orders-new', query: theme ? { tema: theme } : {} }">Criar meu convite</RouterLink>
  </section>
</template>

<script setup lang="ts">
import { INVITE_PRICE } from '@/site/price';

withDefaults(defineProps<{ title?: string; theme?: string }>(), { title: 'Pronto para montar o seu?', theme: undefined });
</script>

<style scoped>
.cta { display: grid; justify-items: start; gap: 12px; padding: clamp(24px, 4vw, 44px); border-radius: 32px; color: #fff; background: var(--grape-700); }
.cta p { margin: 0 0 8px; max-width: 50ch; color: #e6defe; }
.btn { --edge: var(--pumpkin-edge); }
</style>
