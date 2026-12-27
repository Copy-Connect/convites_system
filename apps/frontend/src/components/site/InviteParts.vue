<template>
  <dl class="parts">
    <div v-for="part in inviteParts" :key="part.title"><dt>{{ part.title }}</dt><dd>{{ part.text }}</dd></div>
  </dl>
</template>

<script setup lang="ts">
import { inviteParts } from '@/site/content';
</script>

<style scoped>
.parts { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); gap: 0 40px; margin: 0; }
.parts div { padding: 16px 0; border-bottom: 2px solid var(--line); }
dt { font-weight: 750; font-size: 1.1rem; }
dd { margin: 4px 0 0; max-width: 58ch; color: var(--muted); }
</style>
