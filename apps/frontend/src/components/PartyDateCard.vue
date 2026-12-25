<template>
  <article class="card" :class="{ missing: !text && !editing }">
    <header>
      <h2 class="title-sm">Data e hora</h2>
      <button v-if="!editing" class="link" type="button" @click="edit">{{ text ? 'Mudar data' : 'Informar data' }}</button>
    </header>

    <form v-if="editing" @submit.prevent="save">
      <PartyDateFields v-model="draft" />
      <p v-if="error" class="notice notice-error" role="alert">{{ error }}</p>
      <div class="actions">
        <button class="btn btn-primary" :disabled="saving">{{ saving ? 'Salvando...' : 'Salvar data' }}</button>
        <button class="btn" type="button" :disabled="saving" @click="editing = false">Cancelar</button>
      </div>
      <p v-if="text" class="muted">O convite muda na hora. Avise quem já salvou a data antiga na agenda.</p>
    </form>
    <p v-else-if="text" class="value">{{ text }}</p>
    <p v-else>O convite ainda não diz quando é a festa.</p>
  </article>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import PartyDateFields from './PartyDateFields.vue';
import type { Order } from '@/models/Order';
import { OrdersService } from '@/services/OrdersService';
import { formatPartySchedule, type PartySchedule } from '@/utils/partyDate';
import { getErrorMessage } from '@/utils/requestError';

const props = defineProps<{ order: Order }>();
const emit = defineEmits<{ updated: [order: Order] }>();

const text = computed(() => {
  const value = formatPartySchedule(props.order);
  return value && value[0].toUpperCase() + value.slice(1);
});
const draft = ref<PartySchedule>({ partyDate: '', partyTime: '', partyEndTime: '' });
const editing = ref(false);
const saving = ref(false);
const error = ref('');

function edit() {
  const { partyDate, partyTime, partyEndTime } = props.order;
  draft.value = { partyDate, partyTime, partyEndTime };
  error.value = '';
  editing.value = true;
}

async function save() {
  saving.value = true;
  error.value = '';
  try {
    emit('updated', await OrdersService.updateSchedule(String(props.order.id), draft.value));
    editing.value = false;
  } catch (requestError) {
    error.value = getErrorMessage(requestError, 'Não foi possível salvar a data. Tente de novo.');
  } finally {
    saving.value = false;
  }
}
</script>

<style scoped>
.missing { border-color: var(--pumpkin); background: var(--pumpkin-soft); }
header { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; margin-bottom: 8px; }
form { display: grid; grid-template-columns: minmax(0, 1fr); gap: 18px; }
.actions { display: flex; flex-wrap: wrap; gap: 12px; }
p { margin: 0; }
.value { font-size: 1.15rem; font-weight: 700; }
.muted { color: var(--muted); }
</style>
