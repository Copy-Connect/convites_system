<template>
  <section class="orders">
    <header>
      <h1 class="title">Seus convites</h1>
      <label class="search">
        <span class="visually-hidden">Buscar convite</span>
        <AppIcon name="search" />
        <input v-model.trim="term" class="input" type="search" placeholder="Buscar por nome ou tema" />
      </label>
    </header>

    <div v-if="orders.length" class="filters" role="group" aria-label="Filtrar por situação">
      <button
        v-for="filter in filters"
        :key="filter.value"
        type="button"
        :class="{ active: filter.value === selected }"
        :aria-pressed="filter.value === selected"
        @click="select(filter.value)"
      >
        {{ filter.label }} <b>{{ count(filter.value) }}</b>
      </button>
    </div>

    <p v-if="error" class="notice notice-error" role="alert">
      {{ error }} <button class="link" type="button" @click="loadOrders">Tentar de novo</button>
    </p>
    <p v-else-if="loading" class="notice">Carregando convites...</p>
    <OrdersEmpty v-else-if="!orders.length" />
    <p v-else-if="!visible.length" class="notice">
      Nenhum convite encontrado. <button class="link" type="button" @click="clear">Limpar busca e filtro</button>
    </p>
    <TransitionGroup v-else name="deal" tag="div" class="cards">
      <OrderCard v-for="order in visible" :key="order.id" :order="order" />
    </TransitionGroup>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import AppIcon from '@/components/AppIcon.vue';
import OrderCard from '@/components/OrderCard.vue';
import OrdersEmpty from '@/components/OrdersEmpty.vue';
import type { Order } from '@/models/Order';
import { OrdersService } from '@/services/OrdersService';
import { getOrderThemeLabel, resolveOrderUiState, type OrderUiState } from '@/utils/orderPresentation';
import { getErrorMessage } from '@/utils/requestError';

type Filter = 'all' | OrderUiState;

const filters: Array<{ label: string; value: Filter }> = [
  { label: 'Todos', value: 'all' },
  { label: 'Aguardando pagamento', value: 'pending_payment' },
  { label: 'Pagos', value: 'in_progress' },
  { label: 'Prontos', value: 'completed' },
  { label: 'Cancelados', value: 'canceled' },
];

const route = useRoute();
const router = useRouter();
const orders = ref<Order[]>([]);
const loading = ref(true);
const error = ref('');
const term = ref('');

const selected = computed<Filter>(
  () => filters.find((filter) => filter.value === route.query.status)?.value ?? 'all',
);

const normalize = (value: string) => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const matches = (order: Order, filter: Filter) => filter === 'all' || resolveOrderUiState(order) === filter;
const count = (filter: Filter) => orders.value.filter((order) => matches(order, filter)).length;

const visible = computed(() =>
  orders.value.filter(
    (order) =>
      matches(order, selected.value) &&
      normalize(`${order.name} ${getOrderThemeLabel(order)}`).includes(normalize(term.value)),
  ),
);

function select(value: Filter) {
  void router.replace({ query: value === 'all' ? {} : { status: value } });
}

function clear() {
  term.value = '';
  select('all');
}

async function loadOrders() {
  loading.value = true;
  error.value = '';

  try {
    orders.value = await OrdersService.list();
  } catch (requestError) {
    error.value = getErrorMessage(requestError, 'Não foi possível carregar seus convites.');
  } finally {
    loading.value = false;
  }
}

onMounted(loadOrders);
</script>

<style scoped>
.orders { display: grid; grid-template-columns: minmax(0, 1fr); gap: 22px; }
header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; }
.search { position: relative; flex: 0 1 340px; }
.search svg { position: absolute; top: 15px; left: 15px; color: var(--muted); }
.search .input { padding-left: 46px; }
.filters { display: flex; flex-wrap: wrap; gap: 8px; }
.filters button { min-height: 44px; padding: 0 16px; border: 2px solid var(--line); border-radius: 999px; font-weight: 650; background: var(--paper); transition: background 150ms ease, color 150ms ease; }
.filters button:hover { background: var(--grape-100); }
.filters b { margin-left: 4px; color: var(--grape-600); }
.filters .active { border-color: var(--grape-700); color: #fff; background: var(--grape-700); }
.filters .active b { color: var(--sun); }
.cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(270px, 100%), 1fr)); gap: 22px; }
.deal-move, .deal-enter-active { transition: transform 320ms ease, opacity 220ms ease; }
.deal-enter-from { opacity: 0; transform: scale(0.92); }
.deal-leave-active { display: none; }
@media (max-width: 640px) {
  .search { flex-basis: 100%; }
  .filters { flex-wrap: nowrap; margin: 0 -16px; padding: 4px 16px; overflow-x: auto; scrollbar-width: none; }
  .filters button { flex: none; }
}
</style>
