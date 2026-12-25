<template>
  <div class="picker">
    <label class="search">
      <span class="visually-hidden">Buscar tema</span>
      <AppIcon name="search" />
      <input v-model.trim="term" class="input" type="search" placeholder="Buscar personagem" />
    </label>

    <div class="groups" role="group" aria-label="Tipo de tema">
      <button
        v-for="option in groups"
        :key="option.id"
        type="button"
        :aria-pressed="group === option.id"
        :class="{ on: group === option.id }"
        @click="group = option.id"
      >
        {{ option.label }}
      </button>
    </div>

    <p v-if="!visible.length" class="notice">Não achamos esse nome aqui. Tente em Todos ou busque outro personagem.</p>
    <div class="grid" role="radiogroup" aria-label="Tema do convite">
      <button
        v-for="theme in visible"
        :key="theme.slug"
        type="button"
        role="radio"
        :aria-checked="theme.slug === modelValue"
        :class="{ active: theme.slug === modelValue }"
        @click="$emit('update:modelValue', theme.slug)"
      >
        <img :src="getThemePreview(theme.slug)" :class="{ low: lowArt.has(theme.slug) }" alt="" loading="lazy" />
        <span>{{ theme.name }}</span>
        <i v-if="theme.slug === modelValue"><AppIcon name="check" /></i>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import AppIcon from './AppIcon.vue';
import { superheroThemeOptions, themeGroups } from '@/invites/superheroes/catalog';
import { getThemePreview } from '@/utils/artwork';

defineProps<{ modelValue: string }>();
defineEmits<{ 'update:modelValue': [slug: string] }>();

/** Temas em que os personagens ficam na parte de baixo do fundo. */
const lowArt = new Set<string>([
  'bluey',
  'galinha-pintadinha',
  'peppa-pig',
  'divertida-mente',
  'toy-story',
  'minecraft',
  'roblox',
]);

const term = ref('');
const groups = [{ id: 'todos', label: 'Todos', themes: superheroThemeOptions }, ...themeGroups];
const group = ref<string>('todos');
const normalize = (value: string) =>
  value.normalize('NFD').replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
const visible = computed(() =>
  (groups.find((option) => option.id === group.value) ?? groups[0]).themes.filter((theme) =>
    normalize(theme.name).includes(normalize(term.value)),
  ),
);
</script>

<style scoped>
.picker { display: grid; gap: 18px; }
.search { position: relative; max-width: 360px; }
.search svg { position: absolute; top: 15px; left: 15px; color: var(--muted); }
.search .input { padding-left: 46px; }
.groups { display: flex; flex-wrap: wrap; gap: 10px; }
.groups button { min-height: 44px; padding: 0 18px; border-radius: 999px; color: var(--ink); background: #fff; box-shadow: 0 0 0 2px var(--line); font-weight: 700; }
.groups .on { color: #fff; background: var(--grape-700); box-shadow: none; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(132px, 1fr)); gap: 14px; }
.grid button { position: relative; padding: 0; border-radius: 20px; overflow: hidden; background: #fff; box-shadow: 0 0 0 2px var(--line); text-align: left; transition: transform 240ms var(--spring), box-shadow 150ms ease; }
.grid button:hover { transform: translateY(-5px) rotate(-1deg); }
img { display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; object-position: 50% 25%; }
.low { object-position: 50% 92%; }
.grid span { display: block; padding: 9px 12px 11px; font-weight: 700; line-height: 1.2; }
.grid .active { box-shadow: 0 0 0 5px var(--pumpkin); }
i { position: absolute; top: 10px; right: 10px; display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; color: var(--ink); background: var(--pumpkin); animation: stick 380ms var(--spring); }
@media (max-width: 480px) { .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; } }
</style>
