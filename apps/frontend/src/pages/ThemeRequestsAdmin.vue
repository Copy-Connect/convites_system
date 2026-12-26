<template>
  <section class="admin">
    <header>
      <h1 class="title">Pedidos dos clientes</h1>
      <p class="lede">Ao aprovar, começa a contar o prazo de 48 horas que o cliente vê.</p>
    </header>

    <div class="filters" role="group" aria-label="Filtrar pedidos">
      <button v-for="option in filters" :key="option.id" type="button" :class="{ on: filter === option.id }" :aria-pressed="filter === option.id" @click="filter = option.id">
        {{ option.label }} ({{ count(option.id) }})
      </button>
    </div>

    <p v-if="error" class="notice notice-error" role="alert">{{ error }}</p>
    <p v-if="loaded && !visible.length" class="notice">Nenhum pedido aqui.</p>

    <article v-for="request in visible" :key="request.id" class="card">
      <div class="line">
        <h2 class="title-sm">{{ request.theme }}</h2>
        <span class="status-pill" :class="themeRequestStatus[request.status].class">{{ themeRequestStatus[request.status].label }}</span>
      </div>
      <p v-if="request.details" class="details">{{ request.details }}</p>
      <p class="who">
        {{ request.user.name || 'Sem nome' }}, {{ request.user.email }}.
        <a class="link" :href="whatsapp(request)" target="_blank" rel="noopener">Chamar no WhatsApp</a>
      </p>
      <p class="who">
        Pedido em {{ new Date(request.createdAt).toLocaleDateString('pt-BR') }}.
        <template v-if="request.partyDate">Festa em {{ formatPlainDate(request.partyDate) }}.</template>
        <strong v-if="getThemeRequestDeadline(request)">Entregar até {{ getThemeRequestDeadline(request) }}.</strong>
      </p>

      <label class="field">
        Recado para o cliente (opcional)
        <input v-model="answers[request.id]" maxlength="180" />
      </label>
      <div class="actions">
        <button v-for="action in actions(request.status)" :key="action.status" class="btn" :class="action.class" type="button" :disabled="saving === request.id" @click="answer(request, action.status)">
          {{ action.label }}
        </button>
      </div>
    </article>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';
import { ThemeRequestsService, type CustomerThemeRequest, type ThemeRequestStatus } from '@/services/ThemeRequestsService';
import { getErrorMessage } from '@/utils/requestError';
import { formatPlainDate, getThemeRequestDeadline, themeRequestStatus } from '@/utils/themeRequests';

const filters: Array<{ id: ThemeRequestStatus; label: string }> = [
  { id: 'PENDING', label: 'Em análise' },
  { id: 'APPROVED', label: 'Para fazer' },
  { id: 'AVAILABLE', label: 'Prontos' },
  { id: 'REJECTED', label: 'Não aprovados' },
];

const requests = ref<CustomerThemeRequest[]>([]);
const answers = reactive<Record<string, string>>({});
const filter = ref<ThemeRequestStatus>('PENDING');
const loaded = ref(false);
const saving = ref('');
const error = ref('');
const visible = computed(() => requests.value.filter((request) => request.status === filter.value));

onMounted(async () => {
  try {
    requests.value = await ThemeRequestsService.listAll();
    requests.value.forEach((request) => (answers[request.id] = request.answer));
    loaded.value = true;
  } catch (requestError) {
    error.value = getErrorMessage(requestError, 'Não foi possível carregar os pedidos.');
  }
});

function count(status: ThemeRequestStatus) {
  return requests.value.filter((request) => request.status === status).length;
}

function actions(status: ThemeRequestStatus): Array<{ status: ThemeRequestStatus; label: string; class: string }> {
  const approve = { status: 'APPROVED', label: 'Aprovar', class: 'btn-primary' } as const;
  const reject = { status: 'REJECTED', label: 'Não aprovar', class: 'btn-soft' } as const;
  const publish = { status: 'AVAILABLE', label: 'Já está no site', class: 'btn-primary' } as const;

  return { PENDING: [approve, reject], APPROVED: [publish, reject], REJECTED: [approve], AVAILABLE: [] }[status];
}

function whatsapp({ phone, theme }: CustomerThemeRequest) {
  const number = phone.length <= 11 ? `55${phone}` : phone;
  return `https://wa.me/${number}?text=${encodeURIComponent(`Olá! Aqui é do ConviPlay, sobre o seu pedido do tema ${theme}.`)}`;
}

async function answer(request: CustomerThemeRequest, status: ThemeRequestStatus) {
  saving.value = request.id;
  error.value = '';

  try {
    Object.assign(request, await ThemeRequestsService.answer(request.id, { status, answer: answers[request.id] ?? '' }));
  } catch (requestError) {
    error.value = getErrorMessage(requestError, 'Não foi possível salvar a resposta. Tente de novo.');
  } finally {
    saving.value = '';
  }
}
</script>

<style scoped>
.admin { display: grid; gap: 20px; max-width: 820px; }
header { display: grid; gap: 8px; }
.filters { display: flex; flex-wrap: wrap; gap: 10px; }
.filters button { min-height: 44px; padding: 0 16px; border-radius: 999px; font-weight: 700; background: #fff; box-shadow: 0 0 0 2px var(--line); }
.filters .on { color: #fff; background: var(--grape-700); box-shadow: none; }
.card { display: grid; gap: 12px; overflow-wrap: anywhere; }
.card p { margin: 0; }
.line { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.details { white-space: pre-line; }
.who { color: var(--muted); }
.actions { display: flex; flex-wrap: wrap; gap: 12px; }
</style>
