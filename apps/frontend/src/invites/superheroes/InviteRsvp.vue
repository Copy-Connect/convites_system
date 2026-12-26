<template>
  <div ref="rootRef" class="rsvp">
    <template v-if="mode === 'ask'">
      <p v-if="nudge" class="nudge" role="alert">{{ nudge }}</p>
      <p class="question">Você vai à festa?</p>
      <div class="choices">
        <button class="main" type="button" @click="open('going')">Vou à festa!</button>
        <button type="button" @click="open('notGoing')">Não poderei ir</button>
      </div>
      <button v-if="answered" class="plain" type="button" @click="mode = 'answered'">Voltar à minha resposta</button>
    </template>

    <form v-else-if="mode === 'going'" novalidate @input="clearError" @submit.prevent="confirm">
      <p class="question">Quem vai?</p>
      <p class="help">Coloque você e quem for junto. Depois, toque em confirmar.</p>

      <fieldset v-for="(guest, index) in guests" :key="guest.id">
        <legend>{{ index === 0 ? 'Você' : `Pessoa ${index + 1}` }}</legend>
        <label class="name">
          Nome
          <input v-model.trim="guest.name" maxlength="80" :aria-invalid="wrong === `${guest.id}-name`" :data-field="`${guest.id}-name`" />
        </label>
        <label class="age">
          Idade
          <input v-model="guest.age" type="number" min="1" max="120" inputmode="numeric" :aria-invalid="wrong === `${guest.id}-age`" :data-field="`${guest.id}-age`" />
        </label>
        <button v-if="guests.length > 1" class="plain remove" type="button" :aria-label="`Tirar ${guest.name || `pessoa ${index + 1}`}`" @click="remove(guest.id)">
          Tirar
        </button>
      </fieldset>

      <button v-if="guests.length < MAX_GUESTS" class="add" type="button" :disabled="sending" @click="add">+ Levar mais alguém</button>
      <p v-if="error" class="error" role="alert">{{ error }}</p>
      <p v-if="nudge" class="nudge" role="alert">{{ nudge }}</p>
      <button class="main" :disabled="sending">{{ confirmLabel }}</button>
      <button class="plain" type="button" :disabled="sending" @click="back">Voltar</button>
    </form>

    <form v-else-if="mode === 'notGoing'" novalidate @input="clearError" @submit.prevent="decline">
      <p class="question">Que pena! Quem não poderá ir?</p>
      <label>
        Seu nome
        <input v-model.trim="absentName" maxlength="80" autocomplete="name" :aria-invalid="Boolean(error)" data-field="absent" />
      </label>
      <p v-if="error" class="error" role="alert">{{ error }}</p>
      <p v-if="nudge" class="nudge" role="alert">{{ nudge }}</p>
      <button class="main" :disabled="sending">{{ sending ? 'Enviando...' : 'Avisar que não vou' }}</button>
      <button class="plain" type="button" :disabled="sending" @click="back">Voltar</button>
    </form>

    <div v-else class="answer" role="status">
      <template v-if="reply.going.length">
        <strong><span class="check" aria-hidden="true">✓</span> Presença confirmada!</strong>
        <ul>
          <li v-for="(name, index) in reply.going" :key="index">{{ name }}</li>
        </ul>
        <p>{{ confirmation }}</p>
      </template>
      <template v-if="reply.notGoing.length">
        <strong><span class="check" aria-hidden="true">✓</span> Aviso enviado</strong>
        <p>{{ joinNames(reply.notGoing) }} não {{ reply.notGoing.length > 1 ? 'poderão' : 'poderá' }} ir. Obrigado por avisar!</p>
      </template>
      <p v-if="!publicSlug" class="help">Esta é uma prévia: nada foi salvo. No link dos convidados, a resposta vai para a sua lista.</p>
      <p v-else class="help">Precisa mudar a resposta? Fale com a família.</p>
      <button type="button" @click="mode = 'ask'">Responder por outra pessoa</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue';
import { InvitesService } from '@/services/InvitesService';
import { getErrorMessage } from '@/utils/requestError';
import { joinNames, type InviteReply } from './reply';

const props = defineProps<{
  /** Sem ele o convite é uma prévia: dá para experimentar, mas nada é enviado. */
  publicSlug?: string;
  /** Frase do tema para quem confirmou. */
  confirmation: string;
}>();
/** Respostas já enviadas por este aparelho. */
const reply = defineModel<InviteReply>({ required: true });

// O mesmo limite por envio do servidor.
const MAX_GUESTS = 20;
let lastId = 0;
const newGuest = () => ({ id: ++lastId, name: '', age: '' as number | string });

const answered = computed(() => reply.value.going.length + reply.value.notGoing.length > 0);
const mode = ref<'ask' | 'going' | 'notGoing' | 'answered'>(answered.value ? 'answered' : 'ask');
const rootRef = ref<HTMLElement | null>(null);
const guests = ref([newGuest()]);
const absentName = ref('');
const sending = ref(false);
const error = ref('');
const wrong = ref('');
const nudge = ref('');

const filled = computed(() => guests.value.filter(({ name, age }) => name || age !== ''));
const confirmLabel = computed(() => {
  if (sending.value) {
    return 'Enviando...';
  }
  return filled.value.length > 1 ? `Confirmar ${filled.value.length} pessoas` : 'Confirmar presença';
});

function clearError() {
  error.value = '';
  wrong.value = '';
  nudge.value = '';
}

watch(mode, clearError);

async function focusField(field: string) {
  await nextTick();
  rootRef.value?.querySelector<HTMLElement>(`[data-field="${field}"]`)?.focus();
}

function open(next: 'going' | 'notGoing') {
  mode.value = next;
  void focusField(next === 'going' ? `${guests.value[0].id}-name` : 'absent');
}

function back() {
  mode.value = 'ask';
}

function add() {
  const guest = newGuest();
  guests.value.push(guest);
  void focusField(`${guest.id}-name`);
}

function remove(id: number) {
  guests.value = guests.value.filter((guest) => guest.id !== id);
}

function reject(field: string, message: string) {
  wrong.value = field;
  error.value = message;
  void focusField(field);
}

async function confirm() {
  if (sending.value) {
    return;
  }

  clearError();
  // Uma linha em branco a mais não impede de confirmar.
  const list = filled.value.length ? filled.value : guests.value.slice(0, 1);
  for (const { id, name, age } of list) {
    if (name.length < 2) {
      return reject(`${id}-name`, 'Falta o nome.');
    }
    const years = Number(age);
    if (!Number.isInteger(years) || years < 1 || years > 120) {
      return reject(`${id}-age`, `Falta a idade de ${name}. Para bebês, coloque 1.`);
    }
  }

  await send(async () => {
    const sent = list.map(({ name, age }) => ({ name, age: Number(age) }));
    if (props.publicSlug) {
      await InvitesService.confirmGuests(props.publicSlug, sent);
    }
    reply.value = { ...reply.value, going: [...reply.value.going, ...sent.map(({ name }) => name)] };
    guests.value = [newGuest()];
  }, 'Sua presença ainda não foi confirmada. Verifique a internet e toque de novo.');
}

async function decline() {
  if (sending.value) {
    return;
  }

  clearError();
  const name = absentName.value;
  if (name.length < 2) {
    return reject('absent', 'Digite o nome para avisar a família.');
  }

  await send(async () => {
    if (props.publicSlug) {
      await InvitesService.decline(props.publicSlug, name);
    }
    reply.value = { ...reply.value, notGoing: [...reply.value.notGoing, name] };
    absentName.value = '';
  }, 'O aviso ainda não foi enviado. Verifique a internet e toque de novo.');
}

async function send(action: () => Promise<void>, fallback: string) {
  sending.value = true;
  try {
    await action();
    mode.value = 'answered';
    await nextTick();
    show();
  } catch (requestError) {
    error.value = getErrorMessage(requestError, fallback);
  } finally {
    sending.value = false;
  }
}

function show(target = rootRef.value?.closest('section'), block: ScrollLogicalPosition = 'start') {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block });
}

/** Diz se já dá para encerrar o convite; se não dá, leva a pessoa ao que falta. */
function checkAnswer(): boolean {
  if (mode.value === 'going' && filled.value.length) {
    nudge.value = 'Falta só um passo: toque no botão de confirmar.';
  } else if (mode.value === 'notGoing' && absentName.value) {
    nudge.value = 'Falta só um passo: toque em “Avisar que não vou”.';
  } else if (!answered.value) {
    nudge.value = 'Antes de encerrar, conte se você vai à festa.';
  } else {
    return true;
  }

  // O aviso aparece junto do botão que falta tocar.
  void nextTick(() => show(rootRef.value?.querySelector<HTMLElement>('.nudge'), 'center'));
  return false;
}

defineExpose({ checkAnswer });
</script>

<style scoped>
.rsvp, form, .answer { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
.rsvp { margin-top: 18px; }
p { margin: 0; line-height: 1.5; }
.question { font-size: 1.25rem; font-weight: 850; }
.help { color: var(--theme-muted); }
.choices { display: grid; gap: 10px; }
button { display: inline-flex; align-items: center; justify-content: center; width: 100%; min-height: 54px; padding: 8px 16px; border: 1px solid var(--theme-line); border-radius: 16px; font-weight: 850; color: #fff; background: rgba(0, 0, 0, 0.4); }
button:disabled { opacity: 0.6; }
.main { min-height: 60px; border-color: transparent; font-size: 1.1rem; color: #14091f; background: var(--theme-highlight); }
.add { border-style: dashed; border-color: var(--theme-highlight); }
.plain { min-height: 44px; border: 0; text-decoration: underline; text-underline-offset: 4px; background: none; }
fieldset { display: grid; grid-template-columns: minmax(0, 1fr) 84px; gap: 4px 10px; min-width: 0; margin: 0; padding: 14px; border: 1px solid var(--theme-line); border-radius: 16px; background: rgba(0, 0, 0, 0.3); }
legend { padding: 0 8px; font-weight: 850; color: var(--theme-highlight); }
label { display: grid; gap: 6px; min-width: 0; font-weight: 750; }
input { width: 100%; min-width: 0; min-height: 50px; padding: 0 12px; border: 1px solid var(--theme-line); border-radius: 12px; font-size: 1rem; color: #fff; background: rgba(0, 0, 0, 0.5); }
input[aria-invalid='true'] { border-color: #ff9d9d; }
.remove { grid-column: 1 / -1; justify-self: end; width: auto; }
.error { font-weight: 750; color: #ffb4b4; }
.nudge { padding: 12px 14px; border: 2px solid var(--theme-highlight); border-radius: 14px; font-weight: 800; background: rgba(0, 0, 0, 0.5); }
.answer { overflow-wrap: anywhere; }
.answer strong { display: flex; align-items: center; gap: 10px; font-size: 1.3rem; }
.check { display: grid; place-items: center; flex: none; width: 36px; height: 36px; border-radius: 50%; color: #06240f; background: #5fe08a; }
ul { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; list-style: none; }
li { max-width: 100%; padding: 8px 14px; border: 1px solid var(--theme-line); border-radius: 999px; font-weight: 750; background: rgba(0, 0, 0, 0.4); }
</style>
