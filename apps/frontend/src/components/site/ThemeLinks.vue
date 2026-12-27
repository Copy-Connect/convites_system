<template>
  <ul class="theme-links">
    <li v-for="theme in themes" :key="theme.slug">
      <RouterLink :to="group ? `/convites/${group}/${theme.slug}` : { name: 'orders-new', query: { tema: theme.slug } }">
        <ThemeThumb class="thumb" :slug="theme.slug" :alt="`Convite de aniversário tema ${theme.name}`" />
        <span>{{ theme.name }}</span>
      </RouterLink>
    </li>
  </ul>
</template>

<script setup lang="ts">
import ThemeThumb from '@/components/ThemeThumb.vue';

defineProps<{
  /** Sem grupo, o tema não tem página própria e o toque leva direto a criar o convite. */
  group?: string;
  themes: readonly { slug: string; name: string }[];
}>();
</script>

<style scoped>
.theme-links { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 18px; margin: 0; padding: 0; list-style: none; }
a { display: block; height: 100%; font-weight: 700; line-height: 1.25; transition: transform 240ms var(--spring); }
a:hover { transform: translateY(-5px) rotate(-1deg); }
.thumb { margin-bottom: 9px; border-radius: 20px; }
@media (max-width: 480px) { .theme-links { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 12px; } }
</style>
