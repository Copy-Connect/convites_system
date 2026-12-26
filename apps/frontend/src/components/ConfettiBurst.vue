<template>
  <div class="confetti" aria-hidden="true">
    <i v-for="piece in pieces" :key="piece.id" :style="piece.style" />
  </div>
</template>

<script setup lang="ts">
const colors = ['#ff902a', '#ffcf51', '#7342f2', '#41dcc8', '#ff7097', '#ffffff'];
const pieces = Array.from({ length: 60 }, (_, id) => ({
  id,
  style: {
    left: `${Math.random() * 100}%`,
    background: colors[id % colors.length],
    animationDelay: `${Math.random() * 500}ms`,
    animationDuration: `${1700 + Math.random() * 1400}ms`,
    '--drift': `${Math.random() * 180 - 90}px`,
    '--turn': `${360 + Math.random() * 720}deg`,
  },
}));
</script>

<style scoped>
.confetti { position: fixed; z-index: 50; inset: 0; overflow: hidden; pointer-events: none; }
i { position: absolute; top: -24px; width: 11px; height: 17px; border-radius: 3px; animation: fall 2s ease-in both; }
@keyframes fall { to { transform: translate(var(--drift), 108vh) rotate(var(--turn)); } }
@media (prefers-reduced-motion: reduce) { .confetti { display: none; } }
</style>
