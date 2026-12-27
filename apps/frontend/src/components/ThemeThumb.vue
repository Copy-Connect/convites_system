<template>
  <span class="thumb" :style="{ aspectRatio: ratio }">
    <img :src="getThemePreview(slug)" :style="crop" :alt="alt" loading="lazy" />
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { getThemePreview } from '@/utils/artwork';
import { themeFocus } from '@/utils/themeFocus';

/** Miniatura do fundo do tema, aproximada nos personagens. */
const props = withDefaults(
  defineProps<{
    slug: string;
    /** Largura dividida pela altura. */
    ratio?: number;
    /** Aproxima no rosto quando o corpo inteiro ficaria pequeno. */
    closeUp?: boolean;
    /** Vazio quando o nome do tema já está escrito ao lado. */
    alt?: string;
  }>(),
  { ratio: 0.8, alt: '' },
);

// Medidas em larguras da imagem, que tem proporção 9:16.
const IMAGE_HEIGHT = 16 / 9;
const MARGIN = 1.14;
// Aproximar mais que isso deixaria a imagem borrada.
const SMALLEST_CROP = 0.48;

const crop = computed(() => {
  const [left, top, right, bottom] = (themeFocus[props.slug] ?? [0, 30, 100, 100]).map((value) => value / 100);
  const artWidth = (right - left) * MARGIN;
  const artHeight = (bottom - top) * IMAGE_HEIGHT * MARGIN;

  const wanted = props.closeUp ? artWidth : Math.max(artWidth, artHeight * props.ratio);
  const width = Math.min(1, IMAGE_HEIGHT * props.ratio, Math.max(SMALLEST_CROP, wanted));
  const height = width / props.ratio;

  const x = clamp((left + right) / 2 - width / 2, 1 - width);
  // Se não couber tudo, a prioridade é a parte de cima, onde está o rosto.
  const y =
    artHeight > height
      ? clamp(top * IMAGE_HEIGHT - height * 0.07, IMAGE_HEIGHT - height)
      : clamp(((top + bottom) / 2) * IMAGE_HEIGHT - height / 2, IMAGE_HEIGHT - height);

  return { width: percent(1 / width), left: percent(-x / width), top: percent(-y / height) };
});

function clamp(value: number, max: number) {
  return Math.min(Math.max(value, 0), max);
}

function percent(value: number) {
  return `${(value * 100).toFixed(2)}%`;
}
</script>

<style scoped>
.thumb { position: relative; display: block; overflow: hidden; }
.thumb img { position: absolute; max-width: none; height: auto; aspect-ratio: 9 / 16; }
</style>
