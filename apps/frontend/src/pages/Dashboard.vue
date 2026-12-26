<template>
  <section class="home">
    <header class="hero">
      <div class="hero-copy">
        <h1 class="title">{{ auth.firstName ? `Oi, ${auth.firstName}!` : 'Oi!' }} De quem é a próxima festa?</h1>
        <p>Monte o convite em poucos minutos e veja como fica antes de pagar.</p>
        <RouterLink class="btn btn-primary" :to="{ name: 'orders-new' }">
          <AppIcon name="plus" />Criar convite
        </RouterLink>
      </div>
      <img class="sticker lead" :src="stickers.sonic" alt="" />
      <img class="sticker side" :src="stickers.ladybug" alt="" />
    </header>

    <p v-if="error" class="notice notice-error" role="alert">
      {{ error }} <button class="link" type="button" @click="loadOrders">Tentar de novo</button>
    </p>

    <nav v-if="orders.length" class="summary" aria-label="Resumo dos convites">
      <RouterLink
        v-for="item in summary"
        :key="item.state"
        :to="{ name: 'orders-index', query: { status: item.state } }"
      >
        <strong>{{ item.count }}</strong><span>{{ item.label }}</span>
      </RouterLink>
    </nav>

    <section>
      <div class="section-head">
        <h2 class="title-sm">Convites recentes</h2>
        <RouterLink v-if="orders.length > 4" class="link" :to="{ name: 'orders-index' }">Ver todos</RouterLink>
      </div>
      <p v-if="loading" class="notice">Carregando convites...</p>
      <div v-else-if="orders.length" class="cards">
        <OrderCard v-for="order in orders.slice(0, 4)" :key="order.id" :order="order" />
      </div>
      <OrdersEmpty v-else-if="!error" />
    </section>

    <section>
      <div class="section-head">
        <h2 class="title-sm">Comece por um tema</h2>
        <RouterLink class="link" :to="{ name: 'themes' }">Ver os {{ superheroThemeOptions.length }} temas</RouterLink>
      </div>
      <div class="strip">
        <RouterLink
          v-for="theme in superheroThemeOptions"
          :key="theme.slug"
          :to="{ name: 'orders-new', query: { tema: theme.slug } }"
        >
          <img :src="getThemePreview(theme.slug)" alt="" loading="lazy" />
          <span>{{ theme.name }}</span>
        </RouterLink>
      </div>
    </section>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import AppIcon from '@/components/AppIcon.vue';
import OrderCard from '@/components/OrderCard.vue';
import OrdersEmpty from '@/components/OrdersEmpty.vue';
import { superheroThemeOptions } from '@/invites/superheroes/catalog';
import type { Order } from '@/models/Order';
import { OrdersService } from '@/services/OrdersService';
import { useAuthStore } from '@/stores/auth';
import { getThemePreview, stickers } from '@/utils/artwork';
import { resolveOrderUiState, type OrderUiState } from '@/utils/orderPresentation';
import { getErrorMessage } from '@/utils/requestError';

const auth = useAuthStore();
const orders = ref<Order[]>([]);
const loading = ref(true);
const error = ref('');

const labels: Array<[OrderUiState, string]> = [
  ['pending_payment', 'aguardando pagamento'],
  ['in_progress', 'pagos, falta gerar o link'],
  ['completed', 'prontos para enviar'],
];
const summary = computed(() =>
  labels.map(([state, label]) => ({
    state,
    label,
    count: orders.value.filter((order) => resolveOrderUiState(order) === state).length,
  })),
);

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
.home { display: grid; grid-template-columns: minmax(0, 1fr); gap: 34px; }
.hero { position: relative; min-height: 270px; padding: clamp(24px, 4vw, 46px); border-radius: 32px; overflow: hidden; color: #fff; background: var(--grape-700); }
.hero::after { content: ''; position: absolute; right: 60px; bottom: -190px; width: 420px; aspect-ratio: 1; border-radius: 50%; background: var(--pumpkin); }
.hero-copy { position: relative; z-index: 2; max-width: 540px; }
.hero p { max-width: 40ch; margin: 12px 0 22px; font-size: 1.1rem; color: #e6defe; }
.hero .btn { --edge: var(--pumpkin-edge); }
.hero > img { position: absolute; z-index: 1; }
.lead { right: 180px; bottom: 14px; width: 200px; }
.side { right: 24px; bottom: -14px; width: 170px; animation-delay: 160ms; }

.summary { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
.summary a { display: flex; align-items: center; gap: 14px; padding: 14px 20px; border-radius: 20px; background: var(--grape-100); transition: background 150ms ease; }
.summary a:hover { background: #d9ceff; }
.summary strong { font: 600 2.2rem / 1 var(--font-display); color: var(--grape-700); }
.summary span { font-weight: 600; line-height: 1.25; }

.section-head { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; margin-bottom: 14px; }
.cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(250px, 100%), 1fr)); gap: 20px; }

.strip { display: flex; gap: 14px; margin: 0 -8px; padding: 10px 8px 14px; overflow-x: auto; scroll-snap-type: x proximity; scrollbar-width: thin; scrollbar-color: var(--grape-300) transparent; }
.strip a { flex: 0 0 128px; scroll-snap-align: start; font-weight: 650; line-height: 1.25; transition: transform 240ms var(--spring); }
.strip a:hover { transform: translateY(-6px) rotate(-1.5deg); }
.strip img { display: block; width: 100%; height: 168px; margin-bottom: 8px; border-radius: 18px; object-fit: cover; }

@media (max-width: 860px) {
  .hero { padding-bottom: 205px; }
  .hero::after { right: -30px; bottom: -230px; }
  .lead { right: 120px; bottom: 10px; width: 150px; }
  .side { right: 10px; width: 120px; }
  .summary { gap: 8px; }
  .summary a { flex-direction: column; align-items: flex-start; gap: 6px; padding: 14px; font-size: 0.88rem; }
}
</style>
