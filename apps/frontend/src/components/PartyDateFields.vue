<template>
  <div class="when">
    <label class="field">
      Dia da festa
      <input v-model="model.partyDate" type="date" :min="today" max="2100-12-31" required />
    </label>
    <label class="field">
      Começa às
      <input v-model="model.partyTime" type="time" required />
    </label>
    <label class="field">
      Termina às (opcional)
      <input ref="endRef" v-model="model.partyEndTime" type="time" />
    </label>
    <p v-if="summary" aria-live="polite">{{ summary }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { formatPartySchedule, type PartySchedule } from '@/utils/partyDate';

const model = defineModel<PartySchedule>({ required: true });
const endRef = ref<HTMLInputElement | null>(null);

const now = new Date();
const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
  .map((part) => String(part).padStart(2, '0'))
  .join('-');

const summary = computed(() => {
  const text = formatPartySchedule(model.value);
  return text && model.value.partyDate ? text[0].toUpperCase() + text.slice(1) : '';
});

watch(
  () => [model.value.partyTime, model.value.partyEndTime],
  ([start, end]) => {
    endRef.value?.setCustomValidity(end && end === start ? 'O término precisa ser diferente do início' : '');
  },
);
</script>

<style scoped>
.when { display: grid; grid-template-columns: 1.3fr 1fr 1fr; gap: 18px; align-items: end; }
.when input { min-width: 0; appearance: none; }
p { grid-column: 1 / -1; margin: 0; font-weight: 700; color: var(--grape-700); }
@media (max-width: 640px) {
  .when { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
  .when .field:first-child { grid-column: 1 / -1; }
}
</style>
