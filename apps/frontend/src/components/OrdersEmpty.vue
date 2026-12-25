<template>
  <div class="empty">
    <img class="sticker" :src="stickers['aranha-bolo']" alt="" />
    <div>
      <h2 class="title-sm">Seu primeiro convite aparece aqui</h2>
      <p>Escolha um tema, coloque o nome e veja o convite se montar na hora.</p>
      <RouterLink class="btn btn-primary" :to="{ name: 'orders-new' }">Criar meu primeiro convite</RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { stickers } from '@/utils/artwork';
</script>

<style scoped>
.empty { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 28px; padding: 34px 22px; border: 3px dashed var(--grape-300); border-radius: var(--radius-lg); }
.empty img { width: 150px; }
p { max-width: 38ch; margin: 8px 0 18px; color: var(--muted); }
</style>
