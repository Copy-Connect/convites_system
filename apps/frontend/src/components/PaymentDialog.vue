<template>
  <dialog ref="dialog" class="payment" aria-labelledby="payment-title" @cancel.prevent="close" @click.self="close">
    <div class="inner">
      <header>
        <div>
          <h2 id="payment-title" class="title-sm">Pagar o convite</h2>
          <p class="price">{{ formatMoney(amountCents) }}</p>
        </div>
        <button class="close" type="button" aria-label="Fechar" :disabled="sending" @click="close">×</button>
      </header>

      <p v-if="payment?.cardInReview" class="notice" role="status">
        O pagamento com cartão está em análise no PagBank. Não pague de novo: esta página avisa quando houver resposta.
      </p>

      <template v-else>
        <div class="methods" role="group" aria-label="Forma de pagamento">
          <button type="button" :class="{ active: method === 'pix' }" :aria-pressed="method === 'pix'" :disabled="sending" @click="choose('pix')">Pix</button>
          <button type="button" :class="{ active: method === 'card' }" :aria-pressed="method === 'card'" :disabled="sending" @click="choose('card')">Cartão de crédito</button>
        </div>

        <div v-if="method === 'pix' && pix" class="pix">
          <img v-if="qrCode" :src="qrCode" alt="QR Code do Pix" width="220" height="220" />
          <p>Abra o aplicativo do seu banco, escolha pagar com Pix e leia o QR Code. No celular, copie o código e cole no aplicativo.</p>
          <input class="input code" :value="pix.code" readonly aria-label="Código Pix" @focus="($event.target as HTMLInputElement).select()" />
          <button class="btn btn-primary btn-block" type="button" @click="copy">{{ copied ? 'Código copiado' : 'Copiar código Pix' }}</button>
          <p class="waiting" role="status"><i /> Aguardando o pagamento. O código vale por mais {{ remaining }}.</p>
        </div>

        <form v-else @submit.prevent="submit">
          <template v-if="method === 'card'">
            <label class="field">
              Número do cartão
              <input v-model="card.number" inputmode="numeric" autocomplete="cc-number" maxlength="23" placeholder="0000 0000 0000 0000" required @input="formatNumber" />
            </label>
            <div class="pair">
              <label class="field">
                Validade
                <input v-model="card.expiry" inputmode="numeric" autocomplete="cc-exp" maxlength="7" placeholder="MM/AA" required @input="formatExpiry" />
              </label>
              <label class="field">
                Código (CVV)
                <input v-model="card.securityCode" inputmode="numeric" autocomplete="cc-csc" maxlength="4" pattern="\d{3,4}" title="3 ou 4 números" placeholder="123" required />
              </label>
            </div>
          </template>
          <label class="field">
            {{ method === 'card' ? 'Nome impresso no cartão' : 'Nome completo de quem paga' }}
            <input v-model.trim="name" :autocomplete="method === 'card' ? 'cc-name' : 'name'" maxlength="100" required />
          </label>
          <label class="field">
            {{ method === 'card' ? 'CPF do dono do cartão' : 'CPF' }}
            <input v-model="taxId" inputmode="numeric" autocomplete="off" maxlength="14" placeholder="000.000.000-00" required @input="formatTaxId" />
            <small>O PagBank exige o CPF para fazer a cobrança. O ConviPlay não guarda.</small>
          </label>

          <label v-if="askEmail" class="field">
            Outro e-mail para o recibo
            <input v-model.trim="email" type="email" autocomplete="email" maxlength="60" required />
          </label>

          <p v-if="error || otherError" class="notice notice-error" role="alert">{{ error || otherError }}</p>
          <button class="btn btn-primary btn-block" :disabled="sending || busy">{{ submitLabel }}</button>
        </form>
      </template>

      <footer>
        <p>Pagamento processado pelo PagBank, à vista. Os dados do cartão vão embaralhados direto para ele.</p>
        <button v-if="!payment?.cardInReview" class="link" type="button" :disabled="sending || busy" @click="emit('other')">
          {{ busy ? 'Abrindo o PagBank...' : 'Boleto e outras formas, na página do PagBank' }}
        </button>
      </footer>
    </div>
  </dialog>
</template>

<script setup lang="ts">
import QRCode from 'qrcode';
import { computed, onMounted, onUnmounted, reactive, ref, watch } from 'vue';
import { PaymentsService, type Payment } from '@/services/PaymentsService';
import { useAuthStore } from '@/stores/auth';
import { formatMoney } from '@/utils/orderPresentation';
import { encryptCard, loadPagBank } from '@/utils/pagbank';
import { getErrorMessage, isPayerEmailRefused } from '@/utils/requestError';

const props = defineProps<{ orderId: string; amountCents: number; payment: Payment | null; busy: boolean; otherError: string }>();
const emit = defineEmits<{ change: [payment: Payment]; other: []; close: [] }>();

const dialog = ref<HTMLDialogElement>();
const method = ref<'pix' | 'card'>('pix');
const name = ref(useAuthStore().user?.name ?? '');
const taxId = ref('');
const email = ref('');
const askEmail = ref(false);
const card = reactive({ number: '', expiry: '', securityCode: '' });
const sending = ref(false);
const error = ref('');
const copied = ref(false);
const qrCode = ref('');
const now = ref(Date.now());
const timer = window.setInterval(() => (now.value = Date.now()), 1000);

const remainingMs = computed(() => (props.payment?.pix ? Date.parse(props.payment.pix.expiresAt) - now.value : 0));
const pix = computed(() => (remainingMs.value > 0 ? props.payment!.pix : null));
const remaining = computed(() => {
  const seconds = Math.ceil(remainingMs.value / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
});
const submitLabel = computed(() => {
  if (method.value === 'pix') {
    return sending.value ? 'Gerando o Pix...' : 'Gerar código Pix';
  }
  return sending.value ? 'Processando...' : `Pagar ${formatMoney(props.amountCents)}`;
});

watch(
  () => pix.value?.code,
  async (code) => {
    copied.value = false;
    qrCode.value = code ? await QRCode.toDataURL(code, { width: 440, margin: 1 }) : '';
  },
  { immediate: true },
);

function choose(next: 'pix' | 'card') {
  method.value = next;
  error.value = '';
  if (next === 'card') {
    // Adianta o carregamento; se falhar, o erro aparece ao pagar.
    loadPagBank().catch(() => undefined);
  }
}

function digits(value: string) {
  return value.replace(/\D/g, '');
}

function formatNumber() {
  card.number = digits(card.number).slice(0, 19).replace(/(\d{4})(?=\d)/g, '$1 ');
}

/** O preenchimento automático pode trazer o ano com quatro números. */
function formatExpiry() {
  const value = digits(card.expiry);
  const short = value.length === 6 ? value.slice(0, 2) + value.slice(4) : value.slice(0, 4);
  card.expiry = short.length > 2 ? `${short.slice(0, 2)}/${short.slice(2)}` : short;
}

function formatTaxId() {
  taxId.value = digits(taxId.value)
    .slice(0, 11)
    .replace(/^(\d{3})(\d)/, '$1.$2')
    .replace(/^(\d{3}\.\d{3})(\d)/, '$1.$2')
    .replace(/(\.\d{3})(\d{1,2})$/, '$1-$2');
}

async function encrypt() {
  const expiry = digits(card.expiry);
  const month = Number(expiry.slice(0, 2));
  const year = 2000 + Number(expiry.slice(2));
  if (expiry.length !== 4 || month < 1 || month > 12 || new Date(year, month) <= new Date()) {
    throw new Error('Confira a validade do cartão');
  }

  return encryptCard(await PaymentsService.getCardKey(), {
    holder: name.value,
    number: digits(card.number),
    expMonth: expiry.slice(0, 2),
    expYear: String(year),
    securityCode: card.securityCode,
  });
}

async function submit() {
  sending.value = true;
  error.value = '';

  try {
    const payer = { name: name.value, taxId: taxId.value, ...(askEmail.value && { email: email.value }) };
    const payment =
      method.value === 'pix'
        ? await PaymentsService.payWithPix(props.orderId, payer)
        : await PaymentsService.payWithCard(props.orderId, payer, await encrypt());
    clearCard();
    emit('change', payment);
  } catch (requestError) {
    askEmail.value ||= isPayerEmailRefused(requestError);
    const local = requestError instanceof Error && !('response' in requestError) && !('isAxiosError' in requestError);
    error.value = local
      ? requestError.message
      : getErrorMessage(requestError, 'Não conseguimos falar com o PagBank. Antes de pagar de novo, espere um minuto e veja se o convite foi liberado.');
  } finally {
    sending.value = false;
  }
}

async function copy() {
  try {
    await navigator.clipboard.writeText(pix.value!.code);
    copied.value = true;
  } catch {
    dialog.value?.querySelector<HTMLInputElement>('.code')?.focus();
  }
}

function clearCard() {
  Object.assign(card, { number: '', expiry: '', securityCode: '' });
}

function close() {
  if (!sending.value) {
    emit('close');
  }
}

onMounted(() => dialog.value?.showModal());
onUnmounted(() => {
  clearInterval(timer);
  clearCard();
});
</script>

<style scoped>
.payment { width: min(470px, calc(100vw - 20px)); max-height: 96dvh; padding: 0; border: none; border-radius: 30px; color: var(--ink); background: var(--paper); }
.payment::backdrop { background: rgba(29, 10, 56, 0.75); }
.payment[open] { animation: rise 280ms var(--spring); }
@keyframes rise { from { opacity: 0; transform: translateY(40px); } }
.inner, form, .pix, footer { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.inner { gap: 20px; padding: clamp(18px, 5vw, 30px); }
.inner p { margin: 0; }
header { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; }
.price { font: 600 2rem / 1.1 var(--font-display); color: var(--grape-700); }
.close { width: 44px; height: 44px; flex: none; border: 0; border-radius: 50%; font-size: 1.6rem; line-height: 1; color: var(--ink); background: var(--grape-100); cursor: pointer; }
.methods { display: grid; grid-template-columns: 1fr 1.6fr; gap: 6px; padding: 5px; border-radius: 18px; background: var(--grape-100); }
.methods button { min-height: 46px; padding: 0 8px; border: 0; border-radius: 14px; font: inherit; font-weight: 700; color: var(--ink); background: none; cursor: pointer; }
.methods .active { color: #fff; background: var(--grape-700); }
.pair { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 14px; }
.pix { justify-items: center; text-align: center; }
.pix img { border-radius: 14px; background: #fff; }
.code { width: 100%; font-size: 0.85rem; text-overflow: ellipsis; }
.waiting { display: flex; align-items: center; gap: 10px; font-weight: 700; text-align: left; }
.waiting i { width: 12px; height: 12px; flex: none; border-radius: 50%; background: var(--pumpkin); animation: pulse 1.2s ease-in-out infinite alternate; }
@keyframes pulse { to { transform: scale(0.5); opacity: 0.4; } }
footer { justify-items: center; gap: 8px; text-align: center; font-size: 0.88rem; color: var(--muted); }
footer .link { min-height: 44px; border: 0; background: none; font: inherit; font-weight: 700; color: var(--grape-600); text-decoration: underline; cursor: pointer; }
@media (prefers-reduced-motion: reduce) { .payment[open], .waiting i { animation: none; } }
</style>
