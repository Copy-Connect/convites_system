<template>
  <div v-if="next && !compact" class="fade" aria-hidden="true" />
  <Transition name="cue">
    <button
      v-if="next"
      class="cue"
      :class="{ compact }"
      type="button"
      aria-label="Ver mais informações abaixo: presença, endereço e presentes"
      @click="goNext"
    >
      <span v-if="!compact" class="text">
        <strong>Tem mais aqui embaixo</strong>
        <small>Presença, endereço e presentes</small>
      </span>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 4v15M5 12.500l7 7 7-7" />
      </svg>
    </button>
  </Transition>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref, shallowRef } from 'vue';

const props = defineProps<{ container: HTMLElement | null }>();

/** Próxima parte do convite que ainda não apareceu na tela; sem ela, a seta some. */
const next = shallowRef<HTMLElement | null>(null);
/** Só a seta, no canto: depois de rolar ou quando o aviso cobriria a data e os botões de agenda. */
const compact = ref(false);
let observer: ResizeObserver | undefined;

function update() {
  // Uma parte só conta como vista quando o título dela já aparece acima da seta.
  const limit = window.innerHeight - 150;
  const sections = Array.from(props.container?.querySelectorAll<HTMLElement>(':scope > section') ?? []);
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;

  const hero = props.container?.querySelector<HTMLElement>('.hero-card');
  const heroEnd = hero ? hero.getBoundingClientRect().bottom - parseFloat(getComputedStyle(hero).paddingBottom) : 0;

  compact.value = window.scrollY > 60 || heroEnd > window.innerHeight - 82;
  next.value = atEnd ? null : sections.find((section) => section.getBoundingClientRect().top > limit) ?? null;
}

function goNext() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Vai para a parte seguinte à que está no topo, sem pular nenhuma.
  const sections = Array.from(props.container?.querySelectorAll<HTMLElement>(':scope > section') ?? []);
  const target = sections.find((section) => section.getBoundingClientRect().top > 60) ?? next.value;
  target?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
}

onMounted(() => {
  update();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  observer = new ResizeObserver(update);
  if (props.container) {
    observer.observe(props.container);
  }
});

onUnmounted(() => {
  window.removeEventListener('scroll', update);
  window.removeEventListener('resize', update);
  observer?.disconnect();
});
</script>

<style scoped>
.fade {
  position: fixed;
  z-index: 4;
  inset: auto 0 0;
  height: 82px;
  pointer-events: none;
  background: linear-gradient(transparent, rgba(3, 4, 10, 0.94) 45%);
}

.cue {
  position: fixed;
  z-index: 5;
  bottom: calc(10px + env(safe-area-inset-bottom));
  left: 50%;
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 60px;
  padding: 8px 10px 8px 22px;
  border: 2px solid var(--theme-highlight);
  border-radius: 999px;
  color: #fff;
  white-space: nowrap;
  text-align: left;
  background: color-mix(in srgb, var(--theme-panel-strong) 60%, #05060c);
  box-shadow: 0 12px 34px rgba(0, 0, 0, 0.6), 0 0 26px var(--theme-glow);
  translate: -50% 0;
}

.text { display: grid; line-height: 1.25; }
.text strong { font-size: 1.02rem; }
.text small { font-size: 0.84rem; color: rgba(255, 255, 255, 0.85); }

svg {
  width: 42px;
  height: 42px;
  padding: 9px;
  border-radius: 50%;
  color: #0b0b12;
  background: #fff;
  animation: nudge 1.3s ease-in-out infinite;
}

path { fill: none; stroke: currentColor; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }

/* Depois que a pessoa começa a rolar, fica só a seta no canto, sem cobrir o formulário. */
button.compact { right: 12px; left: auto; min-height: 0; padding: 4px; translate: none; }

.cue-enter-active, .cue-leave-active { transition: opacity 220ms ease; }
.cue-enter-from, .cue-leave-to { opacity: 0; }

@keyframes nudge {
  0%, 100% { transform: translateY(-3px); }
  50% { transform: translateY(4px); }
}

@media (prefers-reduced-motion: reduce) { svg { animation: none; } }
</style>
