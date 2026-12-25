<template>
  <section class="checkout">
    <ConfettiBurst v-if="celebrate" />

    <p v-if="loadError" class="notice notice-error" role="alert">
      {{ loadError }} <RouterLink class="link" :to="{ name: 'orders-index' }">Voltar aos convites</RouterLink>
    </p>
    <p v-else-if="!order" class="notice">Carregando convite...</p>

    <template v-else>
      <header>
        <h1 class="title">{{ headline }}</h1>
        <p class="lede">{{ getOrderTitle(order) }}, tema {{ getOrderThemeLabel(order) }}</p>
      </header>

      <div class="flow">
        <article class="card stage-card" :class="{ done: paid }">
          <span class="number"><AppIcon v-if="paid" name="check" /><template v-else>1</template></span>
          <div class="stage-body">
            <h2 class="title-sm">{{ paid ? 'Pagamento confirmado' : 'Pagar com PIX' }}</h2>
            <template v-if="!paid">
              <p class="price">{{ formatMoney(order.amountCents) }}</p>
              <p v-if="paymentStatus === 'FAILED'" class="notice notice-error">
                O pagamento não foi aprovado. Crie outro convite para tentar de novo.
              </p>
              <template v-else-if="payment">
                <p class="waiting"><i /> Aguardando a confirmação do pagamento</p>
                <img v-if="payment.qrCodeUrl" class="qr" :src="payment.qrCodeUrl" alt="QR Code do PIX" />
                <a v-if="payment.checkoutUrl" class="btn btn-primary" :href="payment.checkoutUrl">Abrir pagamento</a>
                <p class="muted">Esta página se atualiza sozinha. Código: {{ payment.transactionId || payment.id }}</p>
              </template>
              <button v-else class="btn btn-primary" type="button" :disabled="busy" @click="createPix">
                {{ busy ? 'Gerando PIX...' : 'Gerar PIX' }}
              </button>
            </template>
          </div>
        </article>

        <article class="card stage-card" :class="{ locked: !paid, done: ready }">
          <span class="number"><AppIcon v-if="ready" name="check" /><template v-else>2</template></span>
          <div class="stage-body">
            <h2 class="title-sm">Enviar aos convidados</h2>
            <ShareInvite v-if="ready && order.slug" :slug="order.slug" :name="order.name" :when="formatPartySchedule(order)" />
            <template v-else>
              <p class="muted">
                {{ paid ? 'Gere o link e mande para quem você quiser.' : 'O link é liberado depois do pagamento.' }}
              </p>
              <button class="btn btn-primary" type="button" :disabled="busy || !paid" @click="generateInvite">
                Gerar link do convite
              </button>
            </template>
          </div>
        </article>

        <p v-if="error" class="notice notice-error" role="alert">{{ error }}</p>
      </div>

      <aside class="stage">
        <div class="stage-phone">
          <InvitePhone :theme-slug="order.themeSlug" :name="order.name" :age="order.age" :photo="order.inviteImageUrl" :when="formatPartySchedule(order)" />
        </div>
        <RouterLink class="btn btn-soft" :to="{ name: 'orders-invite-preview', params: { id: order.id } }">
          <AppIcon name="play" />Abrir em tela cheia
        </RouterLink>
      </aside>
    </template>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import AppIcon from '@/components/AppIcon.vue';
import ConfettiBurst from '@/components/ConfettiBurst.vue';
import InvitePhone from '@/components/InvitePhone.vue';
import ShareInvite from '@/components/ShareInvite.vue';
import type { Order } from '@/models/Order';
import { OrdersService } from '@/services/OrdersService';
import { PaymentsService } from '@/services/PaymentsService';
import { formatMoney, getOrderThemeLabel, getOrderTitle } from '@/utils/orderPresentation';
import { formatPartySchedule } from '@/utils/partyDate';
import { getErrorMessage } from '@/utils/requestError';

type Payment = {
  id: string;
  status: string;
  transactionId?: string | null;
  qrCodeUrl?: string | null;
  checkoutUrl?: string | null;
};

const route = useRoute();
const orderId = String(route.params.id);

const order = ref<Order | null>(null);
const payment = ref<Payment | null>(null);
const paymentStatus = ref('PENDING');
const loadError = ref('');
const error = ref('');
const busy = ref(false);
const celebrate = ref(false);
let timer: number | undefined;

const paid = computed(() => paymentStatus.value === 'PAID');
const ready = computed(() => paid.value && order.value?.status === 'GENERATED');
const headline = computed(() => {
  if (ready.value) {
    return 'Convite pronto para enviar!';
  }
  return paid.value ? 'Agora é só gerar o link' : 'Falta pouco para o convite sair';
});

async function loadOrder() {
  order.value = await OrdersService.get(orderId);
  if (order.value.paymentStatus) {
    paymentStatus.value = order.value.paymentStatus;
  }
}

function stopPolling() {
  clearInterval(timer);
  timer = undefined;
}

async function pollStatus() {
  try {
    const status = await PaymentsService.getStatusByOrder(orderId);
    if (status) {
      // O QR Code só vem na criação: a consulta não pode apagá-lo.
      payment.value = { ...payment.value, ...status };
      paymentStatus.value = status.status;
    }

    if (paymentStatus.value !== 'PENDING') {
      stopPolling();
      await loadOrder();
    }
  } catch {
    // Falha passageira: a próxima consulta tenta de novo.
  }
}

function startPolling() {
  stopPolling();
  timer = window.setInterval(pollStatus, 4000);
}

async function run(action: () => Promise<void>, fallback: string) {
  busy.value = true;
  error.value = '';

  try {
    await action();
  } catch (requestError) {
    error.value = getErrorMessage(requestError, fallback);
  } finally {
    busy.value = false;
  }
}

const createPix = () =>
  run(async () => {
    payment.value = await PaymentsService.createPix(orderId, order.value?.amountCents ?? 1990);
    paymentStatus.value = payment.value.status;
    startPolling();
  }, 'Não foi possível gerar o PIX. Tente de novo.');

const generateInvite = () =>
  run(async () => {
    await OrdersService.generateInvite(orderId);
    await loadOrder();
    celebrate.value = true;
  }, 'Não foi possível gerar o link. Tente de novo.');

onMounted(async () => {
  try {
    await loadOrder();
  } catch (requestError) {
    loadError.value = getErrorMessage(requestError, 'Não foi possível abrir este convite.');
    return;
  }

  if (order.value?.paymentStatus === 'PENDING') {
    startPolling();
    await pollStatus();
  }
});

onUnmounted(stopPolling);
</script>

<style scoped>
.checkout { display: grid; grid-template-columns: minmax(0, 1fr) 330px; gap: 26px 40px; align-items: start; }
.checkout > .notice, header { grid-column: 1 / -1; }
header { display: grid; gap: 6px; }
.flow { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
.stage-card { display: grid; grid-template-columns: 46px minmax(0, 1fr); gap: 18px; }
.number { display: grid; place-items: center; width: 46px; height: 46px; border-radius: 50%; font: 400 1.4rem / 1 var(--font-display); background: var(--pumpkin); }
.done .number { color: #fff; background: var(--ok); }
.locked { background: transparent; }
.locked .number { background: var(--grape-100); }
.stage-body { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; align-content: center; gap: 14px; }
.stage-body > * { max-width: 100%; }
.stage-body > .share { width: 100%; }
.price { margin: 0; font: 400 2.6rem / 1 var(--font-display); color: var(--grape-700); }
.muted { margin: 0; color: var(--muted); overflow-wrap: anywhere; }
.waiting { display: flex; align-items: center; gap: 12px; margin: 0; font-weight: 700; }
.waiting i { width: 14px; height: 14px; flex: none; border-radius: 50%; background: var(--pumpkin); animation: pulse 1.2s ease-in-out infinite alternate; }
@keyframes pulse { to { transform: scale(0.5); opacity: 0.4; } }
.qr { width: 220px; }
.stage { display: grid; justify-items: center; gap: 22px; padding: 28px 24px; border-radius: 32px; background: var(--grape-700); }
.stage .btn-soft { --edge: var(--grape-300); }
.stage-phone { width: min(230px, 34vh); }
@media (max-width: 860px) { .checkout { grid-template-columns: minmax(0, 1fr); } }
@media (max-width: 480px) { .stage-card { grid-template-columns: minmax(0, 1fr); } }
</style>
