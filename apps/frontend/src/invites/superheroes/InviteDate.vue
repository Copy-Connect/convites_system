<template>
  <div v-if="range" class="when">
    <p class="day">{{ formatPartyDay(order) }}</p>
    <p class="hours">{{ formatPartyHours(order) }}</p>

    <dl v-if="phase === 'before'" role="timer" :aria-label="`Faltam ${parts[0].value} dias e ${parts[1].value} horas`">
      <div v-for="part in parts" :key="part.label" aria-hidden="true">
        <dt>{{ part.label }}</dt>
        <dd>{{ part.value }}</dd>
      </div>
    </dl>
    <p v-else class="now">{{ phase === 'during' ? 'A festa já começou!' : 'Esta festa já aconteceu.' }}</p>

    <div v-if="phase === 'before'" class="actions">
      <a :href="buildGoogleCalendarUrl(order, inviteUrl)" target="_blank" rel="noopener">Salvar no Google Agenda</a>
      <button type="button" @click="download">Salvar em outra agenda</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import type { Order } from '@/models/Order';
import {
  buildCalendarFile,
  buildGoogleCalendarUrl,
  formatPartyDay,
  formatPartyHours,
  getPartyRange,
} from '@/utils/partyDate';

const props = defineProps<{ order: Order; publicSlug?: string }>();

const inviteUrl = props.publicSlug ? `${window.location.origin}/i/${props.publicSlug}` : '';
const range = computed(() => getPartyRange(props.order));
const now = ref(Date.now());
let timer: number | undefined;

const phase = computed(() => {
  if (!range.value || now.value < range.value.start.getTime()) {
    return 'before';
  }
  return now.value < range.value.end.getTime() ? 'during' : 'after';
});

const parts = computed(() => {
  const seconds = Math.max(0, Math.floor(((range.value?.start.getTime() ?? 0) - now.value) / 1000));
  const values = [
    Math.floor(seconds / 86_400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ];
  const labels = [['dia', 'dias'], ['hora', 'horas'], ['min', 'min'], ['seg', 'seg']];
  return values.map((value, index) => ({ value, label: labels[index][value === 1 ? 0 : 1] }));
});

function download() {
  const file = new Blob([buildCalendarFile(props.order, inviteUrl)], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'festa.ics';
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

onMounted(() => {
  timer = window.setInterval(() => (now.value = Date.now()), 1000);
});
onUnmounted(() => clearInterval(timer));
</script>

<style scoped>
.when { display: grid; justify-items: center; gap: 6px; width: 100%; margin-top: 6px; }
p { margin: 0; }
.day { font-size: clamp(1.25rem, 5vw, 1.6rem); font-weight: 800; line-height: 1.25; text-wrap: balance; color: var(--theme-highlight); }
.day::first-letter { text-transform: uppercase; }
.hours { font-size: 1.15rem; font-weight: 700; color: #fff; }
.now { font-weight: 800; color: #fff; }
dl { display: grid; grid-template-columns: repeat(4, minmax(0, 76px)); justify-content: center; gap: 8px; width: 100%; margin: 12px 0; }
dl div { display: grid; padding: 10px 4px; border: 1px solid var(--theme-line); border-radius: 14px; background: rgba(0, 0, 0, 0.4); }
dd { grid-row: 1; margin: 0; font-size: 1.7rem; font-weight: 800; line-height: 1.1; font-variant-numeric: tabular-nums; color: #fff; }
dt { font-size: 0.85rem; color: #fff; }
.actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
a, button { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; padding: 0 16px; border: 1px solid var(--theme-line); border-radius: 12px; font-weight: 700; color: #fff; background: rgba(0, 0, 0, 0.4); }
a { border-color: transparent; color: #14091f; background: var(--theme-highlight); }
button:hover { border-color: #fff; }
</style>
