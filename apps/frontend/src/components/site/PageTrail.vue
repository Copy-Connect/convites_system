<template>
  <nav class="trail" aria-label="Você está em">
    <template v-for="(crumb, index) in crumbs" :key="crumb.path">
      <span v-if="index === crumbs.length - 1" aria-current="page">{{ crumb.name }}</span>
      <template v-else><RouterLink :to="crumb.path">{{ crumb.name }}</RouterLink><i aria-hidden="true">/</i></template>
    </template>
  </nav>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';
import { getPageMeta } from '@/site/meta';

const crumbs = getPageMeta(useRoute())?.crumbs ?? [];
</script>

<style scoped>
.trail { display: flex; flex-wrap: wrap; gap: 2px 8px; align-items: center; font-weight: 600; color: var(--muted); }
.trail a { display: inline-flex; align-items: center; min-height: 40px; text-decoration: underline; text-underline-offset: 3px; }
i { font-style: normal; }
</style>
