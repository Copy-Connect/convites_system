<template>
  <article class="card">
    <header>
      <h2 class="title-sm">Convidados</h2>
      <button v-if="list && !draft" class="link" type="button" @click="edit()">Adicionar convidado</button>
    </header>

    <p v-if="!list && !error" class="muted">Carregando convidados...</p>

    <template v-if="list">
      <dl v-if="list.guests.length" class="totals">
        <div class="main"><dt>Vão</dt><dd>{{ summary.going.length }}</dd></div>
        <div><dt>Até {{ CHILD_MAX_AGE }} anos</dt><dd>{{ summary.children }}</dd></div>
        <div><dt>{{ CHILD_MAX_AGE + 1 }} anos ou mais</dt><dd>{{ summary.adults }}</dd></div>
        <div><dt>Não vão</dt><dd>{{ summary.notGoing.length }}</dd></div>
      </dl>

      <form v-if="draft" @submit.prevent="save">
        <h3>{{ draft.id ? 'Editar convidado' : 'Novo convidado' }}</h3>
        <div class="fields">
          <label class="field">
            Nome
            <input ref="nameRef" v-model.trim="draft.name" minlength="2" maxlength="80" autocomplete="off" required />
          </label>
          <label class="field">
            Idade{{ draft.attending ? '' : ' (opcional)' }}
            <input v-model.number="draft.age" type="number" inputmode="numeric" min="1" max="120" :required="draft.attending" />
          </label>
        </div>
        <div class="answer" role="group" aria-label="Resposta do convidado">
          <label><input v-model="draft.attending" type="radio" name="attending" :value="true" /> Vai</label>
          <label><input v-model="draft.attending" type="radio" name="attending" :value="false" /> Não vai</label>
        </div>
        <div class="actions">
          <button class="btn btn-primary" :disabled="busy">{{ busy ? 'Salvando...' : 'Salvar' }}</button>
          <button class="btn" type="button" :disabled="busy" @click="draft = null">Cancelar</button>
        </div>
      </form>

      <p v-if="!list.guests.length && !draft" class="muted">
        Quem responder pelo convite aparece aqui. Se alguém confirmar por telefone, adicione você mesmo.
      </p>

      <template v-for="group in groups" :key="group.title">
        <h3>{{ group.title }}</h3>
        <ul>
          <li v-for="guest in group.guests" :key="guest.id">
            <span><b>{{ guest.name }}</b> {{ formatAge(guest.age) }}</span>
            <span v-if="removing === guest.id" class="row-actions">
              Apagar da lista?
              <button class="link danger" type="button" :disabled="busy" @click="remove(guest)">Apagar</button>
              <button class="link" type="button" :disabled="busy" @click="removing = ''">Cancelar</button>
            </span>
            <span v-else class="row-actions">
              <button class="link" type="button" :aria-label="`Editar ${guest.name}`" @click="edit(guest)">Editar</button>
              <button class="link" type="button" :aria-label="`Apagar ${guest.name}`" @click="removing = guest.id">Apagar</button>
            </span>
          </li>
        </ul>
      </template>

      <div v-if="list.guests.length" class="actions share">
        <a v-if="whatsapp" class="btn btn-soft" :href="whatsapp" target="_blank" rel="noopener">Enviar no WhatsApp</a>
        <button class="btn btn-soft" type="button" @click="copy">
          <AppIcon :name="copied ? 'check' : 'copy'" />{{ copied ? 'Lista copiada' : 'Copiar lista' }}
        </button>
        <button class="btn btn-soft" type="button" @click="print"><AppIcon name="print" />Imprimir</button>
        <button class="btn btn-soft" type="button" @click="download"><AppIcon name="download" />Baixar planilha</button>
      </div>

      <label v-if="list.canNotify" class="notify">
        <input type="checkbox" :checked="list.notify" :disabled="busy" @change="toggleNotice" />
        <span>Avisar por e-mail quando alguém responder<small>No máximo um aviso por hora.</small></span>
      </label>
    </template>

    <p v-if="error" class="notice notice-error" role="alert">
      {{ error }} <button v-if="!list" class="link" type="button" @click="load()">Tentar de novo</button>
    </p>

    <!-- Fora da página: só existe no papel. -->
    <Teleport to="body">
      <section v-if="list" class="print-list">
        <h1>{{ title }}</h1>
        <p v-if="when">{{ when }}</p>
        <p>{{ describeTotals(summary) }}</p>
        <ol>
          <li v-for="guest in summary.going" :key="guest.id"><i />{{ guest.name }}<span>{{ formatAge(guest.age) }}</span></li>
        </ol>
        <p v-if="summary.notGoing.length">Não poderão ir: {{ summary.notGoing.map(({ name }) => name).join(', ') }}</p>
      </section>
    </Teleport>
  </article>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue';
import AppIcon from './AppIcon.vue';
import type { Order, OrderRsvp, RsvpList } from '@/models/Order';
import { OrdersService } from '@/services/OrdersService';
import { buildGuestCsv, buildGuestText, CHILD_MAX_AGE, describeTotals, formatAge, summarizeGuests } from '@/utils/guestList';
import { formatPartySchedule } from '@/utils/partyDate';
import { getErrorMessage } from '@/utils/requestError';

type Draft = { id?: string; name: string; age: number | null | ''; attending: boolean };

const REFRESH_MS = 30_000;
// Acima disso o WhatsApp pode cortar o texto do link; sobra o botão de copiar.
const MAX_LINK_LENGTH = 6_000;

const props = defineProps<{ order: Order }>();
const orderId = String(props.order.id);
const list = ref<RsvpList | null>(null);
const draft = ref<Draft | null>(null);
const nameRef = ref<HTMLInputElement | null>(null);
const removing = ref('');
const busy = ref(false);
const copied = ref(false);
const error = ref('');
let latest = 0;
let timer: number | undefined;

const title = computed(() => `Convidados da festa de ${props.order.name}`);
const when = computed(() => {
  const value = formatPartySchedule(props.order);
  return value && value[0].toUpperCase() + value.slice(1);
});
const summary = computed(() => summarizeGuests(list.value?.guests ?? []));
const groups = computed(() =>
  [
    { title: 'Vão', guests: summary.value.going },
    { title: 'Não poderão ir', guests: summary.value.notGoing },
  ].filter(({ guests }) => guests.length),
);
const text = computed(() => buildGuestText(title.value, list.value?.guests ?? []));
const whatsapp = computed(() => {
  const url = `https://wa.me/?text=${encodeURIComponent(text.value)}`;
  return url.length <= MAX_LINK_LENGTH ? url : '';
});

/** Só a resposta do pedido mais novo vale: uma atualização antiga não desfaz o que acabou de mudar. */
async function apply(request: Promise<RsvpList>) {
  const current = ++latest;
  const result = await request;
  if (current === latest) {
    list.value = result;
  }
}

async function load(silent = false) {
  try {
    await apply(OrdersService.listRsvps(orderId));
    if (!silent) {
      error.value = '';
    }
  } catch (requestError) {
    // Na atualização automática, uma falha de conexão não incomoda: a próxima tenta de novo.
    if (!silent) {
      error.value = getErrorMessage(requestError, 'Não foi possível carregar os convidados.');
    }
  }
}

async function change(request: () => Promise<RsvpList>, message: string) {
  if (busy.value) {
    return false;
  }

  busy.value = true;
  error.value = '';
  try {
    await apply(request());
    return true;
  } catch (requestError) {
    error.value = getErrorMessage(requestError, message);
    return false;
  } finally {
    busy.value = false;
  }
}

async function edit(guest?: OrderRsvp) {
  draft.value = guest
    ? { id: guest.id, name: guest.name, age: guest.age, attending: guest.attending }
    : { name: '', age: '', attending: true };
  removing.value = '';
  error.value = '';
  await nextTick();
  nameRef.value?.focus();
}

async function save() {
  if (!draft.value) {
    return;
  }

  const { id, name, age, attending } = draft.value;
  const input = { name, age: age === '' ? null : age, attending };
  const saved = await change(
    () => (id ? OrdersService.updateRsvp(orderId, id, input) : OrdersService.addRsvp(orderId, input)),
    'Não foi possível salvar o convidado. Tente de novo.',
  );
  if (saved) {
    draft.value = null;
  }
}

async function remove(guest: OrderRsvp) {
  if (await change(() => OrdersService.removeRsvp(orderId, guest.id), 'Não foi possível apagar o convidado. Tente de novo.')) {
    removing.value = '';
    if (draft.value?.id === guest.id) {
      draft.value = null;
    }
  }
}

async function toggleNotice(event: Event) {
  const box = event.target as HTMLInputElement;
  if (!(await change(() => OrdersService.setRsvpNotice(orderId, box.checked), 'Não foi possível mudar os avisos. Tente de novo.'))) {
    box.checked = list.value?.notify ?? true;
  }
}

async function copy() {
  error.value = '';
  try {
    await navigator.clipboard.writeText(text.value);
    copied.value = true;
    window.setTimeout(() => (copied.value = false), 2500);
  } catch {
    error.value = 'Não foi possível copiar a lista neste navegador.';
  }
}

function print() {
  window.print();
}

function download() {
  const url = URL.createObjectURL(new Blob([buildGuestCsv(list.value?.guests ?? [])], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'convidados.csv';
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function refresh() {
  if (!document.hidden && !busy.value) {
    void load(true);
  }
}

onMounted(() => {
  void load();
  timer = window.setInterval(refresh, REFRESH_MS);
  document.addEventListener('visibilitychange', refresh);
});
onUnmounted(() => {
  window.clearInterval(timer);
  document.removeEventListener('visibilitychange', refresh);
});
</script>

<style scoped>
header { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; margin-bottom: 12px; }
header .link { flex: none; }
h3 { margin: 22px 0 6px; font-size: 1rem; }
p { margin: 0; }
.muted, small { color: var(--muted); }
.totals { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin: 0; }
.totals div { display: flex; flex-direction: column-reverse; justify-content: flex-end; padding: 12px 14px; border-radius: 16px; background: var(--grape-100); }
.totals .main { color: #fff; background: var(--grape-700); }
.totals dt { font-size: 0.9rem; line-height: 1.25; }
.totals dd { margin: 0; font: 600 1.8rem/1.1 var(--font-display); }
form { display: grid; gap: 16px; margin-top: 18px; padding: 18px; border-radius: 18px; background: var(--grape-50); }
form h3 { margin: 0; }
.fields { display: grid; grid-template-columns: minmax(0, 1fr) 150px; gap: 14px; }
.answer { display: flex; gap: 24px; }
.answer label { display: flex; align-items: center; gap: 8px; min-height: 44px; font-weight: 650; }
input[type='radio'], input[type='checkbox'] { flex: none; width: 20px; height: 20px; margin: 0; accent-color: var(--grape-600); }
.actions { display: flex; flex-wrap: wrap; gap: 12px; }
ul { margin: 0; padding: 0; list-style: none; }
li { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 2px 16px; padding: 4px 0; border-top: 2px solid var(--line); overflow-wrap: anywhere; }
li > span:first-child { flex: 1 1 160px; min-width: 0; }
.row-actions { display: flex; align-items: center; gap: 16px; }
.row-actions .link { min-height: 44px; padding: 0; }
.danger { color: var(--bad); }
.share { margin-top: 22px; }
.notify { display: flex; align-items: flex-start; gap: 12px; margin-top: 22px; font-weight: 650; }
.notify small { display: block; font-weight: 450; }
.notice { margin-top: 16px; }
.print-list { display: none; }

@media (max-width: 560px) {
  .totals { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .fields { grid-template-columns: minmax(0, 1fr); }
  .actions .btn { width: 100%; }
}
</style>

<style>
@media print {
  body:has(> .print-list) > *:not(.print-list) { display: none !important; }
  .print-list { display: block !important; color: #000; font-size: 12pt; }
  .print-list h1 { margin: 0 0 6pt; font-size: 18pt; }
  .print-list p { margin: 0 0 6pt; }
  .print-list ol { margin: 12pt 0; padding: 0; list-style: none; }
  .print-list li { display: flex; align-items: center; gap: 10pt; padding: 5pt 0; border-bottom: 1px solid #bbb; break-inside: avoid; }
  .print-list li i { flex: none; width: 12pt; height: 12pt; border: 1px solid #000; }
  .print-list li span { margin-left: auto; white-space: nowrap; }
}
</style>
