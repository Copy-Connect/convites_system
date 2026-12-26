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
            <h2 class="title-sm">{{ paid ? 'Pagamento confirmado' : 'Pagar o convite' }}</h2>
            <template v-if="!paid">
              <p class="price">{{ formatMoney(order.amountCents) }}</p>
              <p class="muted">
                {{ direct ? 'Pix ou cartão de crédito, à vista, sem sair do ConviPlay.' : `Pix, cartão ou boleto, à vista, na página segura do ${providerName}.` }}
              </p>
              <p v-if="waiting" class="waiting"><i /> {{ payment?.cardInReview ? 'Pagamento em análise no PagBank' : 'Aguardando a confirmação do pagamento' }}</p>
              <button v-if="direct" class="btn btn-primary" type="button" :disabled="busy" @click="paying = true">
                {{ payment?.pix ? 'Ver o código Pix' : 'Pagar agora' }}
              </button>
              <button v-else class="btn btn-primary" type="button" :disabled="busy" @click="openPayment">
                {{ busy ? `Abrindo o ${providerName}...` : waiting ? 'Abrir pagamento de novo' : 'Ir para o pagamento' }}
              </button>
              <p v-if="waiting" class="muted">
                Já pagou? Não precisa pagar de novo. Esta página se atualiza sozinha. Pix e cartão costumam confirmar em instantes; o boleto pode levar alguns dias úteis.
              </p>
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

      <PaymentDialog
        v-if="paying && !paid"
        :order-id="orderId"
        :amount-cents="order.amountCents ?? 0"
        :payment="payment"
        :busy="busy"
        :other-error="error"
        @change="updatePayment"
        @other="openPayment"
        @close="paying = false"
      />
    </template>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import AppIcon from '@/components/AppIcon.vue';
import ConfettiBurst from '@/components/ConfettiBurst.vue';
import InvitePhone from '@/components/InvitePhone.vue';
import PaymentDialog from '@/components/PaymentDialog.vue';
import ShareInvite from '@/components/ShareInvite.vue';
import type { Order } from '@/models/Order';
import { OrdersService } from '@/services/OrdersService';
import { PaymentsService, type Payment, type PaymentProvider } from '@/services/PaymentsService';
import { formatMoney, getOrderThemeLabel, getOrderTitle } from '@/utils/orderPresentation';
import { formatPartySchedule } from '@/utils/partyDate';
import { getErrorMessage } from '@/utils/requestError';

const route = useRoute();
const orderId = String(route.params.id);

const order = ref<Order | null>(null);
const payment = ref<Payment | null>(null);
const paymentStatus = ref('PENDING');
const loadError = ref('');
const error = ref('');
const busy = ref(false);
const direct = ref(false);
const provider = ref<PaymentProvider>('mercadopago');
const paying = ref(false);
const celebrate = ref(false);
let timer: number | undefined;

const providerName = computed(() => (provider.value === 'pagbank' ? 'PagBank' : 'Mercado Pago'));
const paid = computed(() => paymentStatus.value === 'PAID');
const ready = computed(() => paid.value && order.value?.status === 'GENERATED');
/** Existe uma cobrança aberta que o cliente ainda pode pagar. */
const waiting = computed(() => Boolean(payment.value?.checkoutUrl || payment.value?.pix || payment.value?.cardInReview));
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
    const status = await PaymentsService.getStatus(orderId);
    direct.value = status.direct;
    provider.value = status.provider;
    await updatePayment(status.payment);
  } catch {
    // Falha passageira: a próxima consulta tenta de novo.
  }
}

async function updatePayment(current: Payment | null) {
  payment.value = current;
  paymentStatus.value = current?.status ?? 'PENDING';

  if (paymentStatus.value !== 'PENDING') {
    stopPolling();
    await loadOrder();
  } else if (current && !timer) {
    startPolling();
  }
}

function startPolling() {
  stopPolling();
  timer = window.setInterval(pollStatus, 5000);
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

const openPayment = () =>
  run(async () => {
    payment.value = await PaymentsService.checkout(orderId);
    paymentStatus.value = payment.value.status;

    const { checkoutUrl, returnsToSite } = payment.value;
    if (!checkoutUrl) {
      await loadOrder();
      return;
    }

    startPolling();
    // Quando a página de pagamento não traz o cliente de volta, o pagamento abre em outra aba e esta continua aqui.
    const tab = returnsToSite ? null : window.open(checkoutUrl, '_blank');
    if (tab) {
      tab.opener = null;
    } else {
      window.location.assign(checkoutUrl);
    }
  }, 'Não foi possível abrir o pagamento. Tente de novo.');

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

  if (!paid.value) {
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
.number { display: grid; place-items: center; width: 46px; height: 46px; border-radius: 50%; font: 600 1.4rem / 1 var(--font-display); background: var(--pumpkin); }
.done .number { color: #fff; background: var(--ok); }
.locked { background: transparent; }
.locked .number { background: var(--grape-100); }
.stage-body { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; align-content: center; gap: 14px; }
.stage-body > * { max-width: 100%; }
.stage-body > .share { width: 100%; }
.price { margin: 0; font: 600 2.6rem / 1 var(--font-display); color: var(--grape-700); }
.muted { margin: 0; color: var(--muted); overflow-wrap: anywhere; }
.waiting { display: flex; align-items: center; gap: 12px; margin: 0; font-weight: 700; }
.waiting i { width: 14px; height: 14px; flex: none; border-radius: 50%; background: var(--pumpkin); animation: pulse 1.2s ease-in-out infinite alternate; }
@keyframes pulse { to { transform: scale(0.5); opacity: 0.4; } }
.stage { display: grid; justify-items: center; gap: 22px; padding: 28px 24px; border-radius: 32px; background: var(--grape-700); }
.stage .btn-soft { --edge: var(--grape-300); }
.stage-phone { width: min(230px, 34vh); }
@media (max-width: 860px) { .checkout { grid-template-columns: minmax(0, 1fr); } }
@media (max-width: 480px) { .stage-card { grid-template-columns: minmax(0, 1fr); } }
</style>
