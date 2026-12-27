<template>
  <button class="hero-button" type="button" aria-label="Abrir convite">
    <!-- SVG estático do projeto (buttons/art.ts); não recebe dados do usuário. -->
    <span ref="artRef" class="hero-button-art" v-html="svg" />
  </button>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue';
import type { SuperheroTheme } from '../themes';
import { fitButtonLabel, renderButtonSvg } from './render';
import './hero-button.css';

const props = defineProps<{ theme: SuperheroTheme }>();
const artRef = ref<HTMLElement | null>(null);
const svg = computed(() => renderButtonSvg(props.theme.slug));

function fit() {
  if (artRef.value) {
    fitButtonLabel(artRef.value);
  }
}

async function refit() {
  await nextTick();
  fit();
  // Mede de novo com a fonte do tema; se ela falhar, vale o ajuste da reserva.
  await document.fonts.load(`40px ${props.theme.fontFamily}`).catch(() => undefined);
  fit();
}

// Só no navegador: as páginas públicas também são montadas fora dele, sem tela para medir.
onMounted(refit);
watch(() => props.theme.slug, refit);
</script>
