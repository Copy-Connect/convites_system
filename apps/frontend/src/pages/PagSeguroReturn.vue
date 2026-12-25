<template>
  <main class="wrap">
    <section class="card">
      <img class="sticker" :src="stickers[view.sticker]" alt="" />
      <h1 class="title" aria-live="polite">{{ view.title }}</h1>
      <p>{{ view.text }}</p>
      <p v-if="payment?.amountCents" class="price">{{ formatMoney(payment.amountCents) }}</p>
      <RouterLink
        class="btn btn-primary"
        :to="payment?.orderId ? { name: 'orders-checkout', params: { id: payment.orderId } } : { name: 'orders-index' }"
      >
        {{ payment?.orderId ? 'Voltar ao convite' : 'Ver meus convites' }}
      </RouterLink>
    </section>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { ApiClient } from '@/services/ApiClient';
import { stickers } from '@/utils/artwork';
import { formatMoney } from '@/utils/orderPresentation';

type Payment = { orderId: string; amountCents?: number; status: 'PENDING' | 'PAID' | 'FAILED' };

const route = useRoute();
const api = new ApiClient();
const transactionId = route.query.transaction_id || route.query.tid;
const orderId = route.query.order_id || route.query.orderId || route.query.reference;

const payment = ref<Payment | null>(null);
const checked = ref(false);
const failed = ref(false);
let timer: number | undefined;

const view = computed(() => {
  if (payment.value?.status === 'PAID') {
    return { title: 'Pagamento aprovado!', text: 'Volte ao convite para gerar o link e enviar aos convidados.', sticker: 'aranha-bolo' };
  }
  if (payment.value?.status === 'FAILED') {
    return { title: 'O pagamento não foi aprovado', text: 'Nenhum link foi liberado. Você pode criar outro convite.', sticker: 'stitch' };
  }
  if (payment.value) {
    return { title: 'Aguardando o pagamento', text: 'Assim que for confirmado, esta página avisa você.', sticker: 'sonic' };
  }
  if (failed.value) {
    return { title: 'Não conseguimos consultar agora', text: 'Vamos tentar de novo em alguns segundos.', sticker: 'stitch' };
  }
  return checked.value
    ? { title: 'Pagamento não encontrado', text: 'Confira a situação na lista dos seus convites.', sticker: 'stitch' }
    : { title: 'Conferindo o pagamento...', text: 'Leva só um instante.', sticker: 'sonic' };
});

async function poll() {
  try {
    payment.value = await api.get<Payment | null>('/payments/status', {
      transaction_id: transactionId,
      order_id: orderId,
    });
    failed.value = false;
    checked.value = true;
    if (payment.value && payment.value.status !== 'PENDING') {
      clearInterval(timer);
    }
  } catch {
    failed.value = true;
  }
}

onMounted(() => {
  if (!transactionId && !orderId) {
    checked.value = true;
    return;
  }
  timer = window.setInterval(poll, 5000);
  void poll();
});
onUnmounted(() => clearInterval(timer));
</script>

<style scoped>
.wrap { display: grid; place-items: center; min-height: 100dvh; padding: 20px; background: var(--grape-700); }
.card { display: grid; justify-items: center; gap: 14px; width: min(480px, 100%); text-align: center; }
.card img { width: 150px; }
p { margin: 0; }
.price { font: 400 2rem / 1 var(--font-display); color: var(--grape-700); }
</style>
