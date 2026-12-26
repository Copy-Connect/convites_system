<template>
  <section class="builder">
    <header class="top">
      <h1 class="title">{{ steps[step].title }}</h1>
      <ol class="steps">
        <li v-for="(item, index) in steps" :key="item.label">
          <button
            type="button"
            :class="{ current: index === step, done: index < step }"
            :disabled="index > furthest || loading"
            :aria-current="index === step ? 'step' : undefined"
            @click="goTo(index)"
          >
            <b><AppIcon v-if="index < step" name="check" /><template v-else>{{ index + 1 }}</template></b>
            <span>{{ item.label }}</span>
          </button>
        </li>
      </ol>
    </header>

    <form ref="formRef" novalidate @submit.prevent="next">
      <div v-show="step === 0" class="panel">
        <ThemePicker v-model="themeSlug" />
      </div>

      <div v-show="step === 1" class="panel card">
        <div class="pair name-age">
          <label class="field">
            Nome do aniversariante
            <input v-model="name" maxlength="80" autocomplete="off" placeholder="Ex.: Alice" required />
          </label>
          <label class="field">
            Idade que vai fazer
            <input v-model.number="age" type="number" inputmode="numeric" min="1" max="120" required />
          </label>
        </div>

        <div class="photo-row">
          <img v-if="photo" :src="photo" alt="Foto escolhida" />
          <div>
            <strong>Foto do aniversariante (opcional)</strong>
            <p>Aparece na abertura do convite. Prefira uma foto com o rosto no centro.</p>
            <div class="photo-actions">
              <label class="btn btn-soft">
                {{ photo ? 'Trocar foto' : 'Escolher foto' }}
                <input class="visually-hidden" type="file" accept="image/png,image/jpeg,image/webp" @change="choosePhoto" />
              </label>
              <button v-if="photo" class="link" type="button" @click="photo = ''">Remover</button>
            </div>
            <p v-if="photoError" class="notice notice-error" role="alert">{{ photoError }}</p>
          </div>
        </div>
      </div>

      <div v-show="step === 2" class="panel card">
        <PartyDateFields v-model="schedule" />
        <p class="lede">O convidado abre o mapa com o endereço direto no convite.</p>
        <div class="address">
          <label class="field w2">
            CEP
            <input :value="address.zipCode" inputmode="numeric" maxlength="9" pattern="\d{5}-\d{3}" title="Use os 8 números do CEP" placeholder="00000-000" autocomplete="postal-code" required @input="updateZipCode" />
          </label>
          <label class="field w4">
            Rua
            <input v-model.trim="address.street" placeholder="Ex.: Rua das Flores" required />
          </label>
          <label class="field w2">
            Número
            <input v-model.trim="address.addressNumber" placeholder="Ex.: 120" required />
          </label>
          <label class="field w4">
            Bairro
            <input v-model.trim="address.neighborhood" placeholder="Ex.: Centro" required />
          </label>
          <label class="field w4">
            Cidade
            <input v-model.trim="address.city" placeholder="Ex.: São Paulo" required />
          </label>
          <label class="field w2">
            Estado
            <input :value="address.stateCode" maxlength="2" pattern="[A-Z]{2}" title="Use a sigla do estado, como SP" placeholder="SP" required @input="updateStateCode" />
          </label>
          <label class="field w3">
            Complemento (opcional)
            <input v-model.trim="address.complement" placeholder="Ex.: Salão 2" />
          </label>
          <label class="field w3">
            Ponto de referência (opcional)
            <input v-model.trim="address.referencePoint" placeholder="Ex.: Em frente à praça" />
          </label>
        </div>
      </div>

      <div v-show="step === 3" class="panel card">
        <div>
          <h2 class="title-sm">Lista de presentes (opcional)</h2>
          <p class="lede">Os convidados reservam no convite e ninguém repete presente. Dá para mudar depois.</p>
        </div>
        <GiftListEditor v-model="giftList" />

        <dl class="review">
          <div>
            <dt>Tema</dt>
            <dd>{{ getSuperheroTheme(themeSlug).name }}</dd>
            <button class="link" type="button" aria-label="Mudar tema" @click="goTo(0)">Mudar</button>
          </div>
          <div>
            <dt>Festa de</dt>
            <dd>{{ name }}, {{ age }} {{ age === 1 ? 'ano' : 'anos' }}</dd>
            <button class="link" type="button" aria-label="Mudar aniversariante" @click="goTo(1)">Mudar</button>
          </div>
          <div>
            <dt>Quando</dt>
            <dd class="when">{{ when }}</dd>
            <button class="link" type="button" aria-label="Mudar data" @click="goTo(2)">Mudar</button>
          </div>
          <div>
            <dt>Local</dt>
            <dd class="multiline">{{ formattedAddress }}</dd>
            <button class="link" type="button" aria-label="Mudar local" @click="goTo(2)">Mudar</button>
          </div>
        </dl>
        <p v-if="error" class="notice notice-error" role="alert">{{ error }}</p>
      </div>

      <footer class="actions">
        <button v-if="step > 0" class="btn" type="button" :disabled="loading" @click="goTo(step - 1)">
          <AppIcon name="back" />Voltar
        </button>
        <button v-if="!wide" class="btn btn-soft" type="button" @click="openPreview">
          <AppIcon name="phone" />Ver prévia
        </button>
        <button class="btn btn-primary next" :disabled="loading">
          {{ step < 3 ? 'Continuar' : loading ? 'Criando...' : 'Criar convite' }}
        </button>
      </footer>
    </form>

    <component :is="wide ? 'aside' : 'dialog'" ref="stageRef" class="stage" @click.self="closePreview">
      <div class="stage-inner">
        <div class="stage-phone">
          <InvitePhone :theme-slug="themeSlug" :name="name" :age="age || null" :photo="photo" :when="when" />
        </div>
        <button class="btn btn-soft" type="button" @click="music.toggle(themeSlug)">
          <AppIcon :name="music.playingSlug.value ? 'stop' : 'play'" />
          {{ music.playingSlug.value ? 'Parar música' : 'Ouvir música' }}
        </button>
        <p v-if="music.message.value">{{ music.message.value }}</p>
        <button v-if="!wide" class="btn btn-primary" type="button" @click="closePreview">Fechar prévia</button>
      </div>
    </component>
  </section>
</template>

<script setup lang="ts">
import { computed, nextTick, reactive, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import AppIcon from '@/components/AppIcon.vue';
import GiftListEditor from '@/components/GiftListEditor.vue';
import InvitePhone from '@/components/InvitePhone.vue';
import PartyDateFields from '@/components/PartyDateFields.vue';
import ThemePicker from '@/components/ThemePicker.vue';
import { useMediaQuery } from '@/composables/useMediaQuery';
import { useThemeMusic } from '@/composables/useThemeMusic';
import { defaultSuperheroThemeSlug, isSuperheroThemeSlug } from '@/invites/superheroes/catalog';
import { getSuperheroTheme } from '@/invites/superheroes/themes';
import type { Gift } from '@/models/Order';
import { OrdersService } from '@/services/OrdersService';
import { formatOrderAddress, formatZipCode } from '@/utils/orderInvite';
import { formatPartySchedule, type PartySchedule } from '@/utils/partyDate';
import { readPhoto } from '@/utils/photo';
import { getErrorMessage } from '@/utils/requestError';

const steps = [
  { label: 'Tema', title: 'Qual é o tema da festa?' },
  { label: 'Aniversariante', title: 'Quem está fazendo aniversário?' },
  { label: 'Data e local', title: 'Quando e onde vai ser?' },
  { label: 'Revisão', title: 'Tudo certo com o convite?' },
];

const route = useRoute();
const router = useRouter();
const music = useThemeMusic();
const wide = useMediaQuery('(min-width: 1000px)');

const requested = String(route.query.tema || '');
const startsWithTheme = isSuperheroThemeSlug(requested);

const themeSlug = ref<string>(startsWithTheme ? requested : defaultSuperheroThemeSlug);
// Quem chega com o tema escolhido vai direto para o nome.
const step = ref(startsWithTheme ? 1 : 0);
const furthest = ref(step.value);
const name = ref('');
const age = ref<number | ''>('');
const photo = ref('');
const photoError = ref('');
const giftList = ref<{ giftListUrl: string; gifts: Gift[] }>({ giftListUrl: '', gifts: [] });
const address = reactive({
  zipCode: '',
  street: '',
  addressNumber: '',
  neighborhood: '',
  city: '',
  stateCode: '',
  complement: '',
  referencePoint: '',
});
const schedule = ref<PartySchedule>({ partyDate: '', partyTime: '', partyEndTime: '' });
const when = computed(() => (schedule.value.partyDate ? formatPartySchedule(schedule.value) : ''));
const formattedAddress = computed(() => formatOrderAddress(address));
const loading = ref(false);
const error = ref('');
const formRef = ref<HTMLFormElement | null>(null);
const stageRef = ref<HTMLElement | null>(null);

watch(themeSlug, () => {
  music.stop();
  music.message.value = '';
});

function updateZipCode(event: Event) {
  const input = event.target as HTMLInputElement;
  address.zipCode = input.value = formatZipCode(input.value);
}

function updateStateCode(event: Event) {
  const input = event.target as HTMLInputElement;
  address.stateCode = input.value = input.value.toUpperCase().replace(/[^A-Z]/g, '');
}

async function choosePhoto(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  photoError.value = '';
  if (!file) {
    return;
  }

  try {
    photo.value = await readPhoto(file);
  } catch (readError) {
    photoError.value = (readError as Error).message;
  } finally {
    input.value = '';
  }
}

/** Valida só os campos da etapa e leva o foco ao primeiro com problema. */
function isStepValid(index: number) {
  const panel = formRef.value?.querySelectorAll('.panel')[index];
  const fields = [...(panel?.querySelectorAll<HTMLInputElement>('input, textarea') ?? [])];
  const invalid = fields.find((field) => !field.checkValidity());
  if (invalid) {
    invalid.focus();
    invalid.reportValidity();
  }
  return !invalid;
}

function goTo(index: number) {
  if (index > step.value && !isStepValid(step.value)) {
    return;
  }

  step.value = index;
  furthest.value = Math.max(furthest.value, index);
  void nextTick(() => window.scrollTo({ top: 0 }));
}

async function next() {
  if (step.value < steps.length - 1) {
    goTo(step.value + 1);
    return;
  }

  // Inclui as etapas anteriores, que podem ter mudado depois de validadas.
  for (const index of [1, 2, 3]) {
    step.value = index;
    await nextTick();
    if (!isStepValid(index)) {
      return;
    }
  }
  await submit();
}

async function submit() {
  loading.value = true;
  error.value = '';

  try {
    const order = await OrdersService.create({
      ...address,
      ...schedule.value,
      name: name.value.trim(),
      age: Number(age.value),
      address: formattedAddress.value,
      inviteImageUrl: photo.value,
      themeSlug: themeSlug.value,
      giftListUrl: giftList.value.giftListUrl,
      gifts: giftList.value.gifts.filter((gift) => gift.name.trim()),
      possibleGuests: [],
    });
    await router.push({ name: 'orders-checkout', params: { id: order.id } });
  } catch (requestError) {
    error.value = getErrorMessage(requestError, 'Não foi possível criar o convite. Tente de novo.');
  } finally {
    loading.value = false;
  }
}

function openPreview() {
  (stageRef.value as HTMLDialogElement | null)?.showModal();
}

function closePreview() {
  if (!wide.value) {
    music.stop();
    (stageRef.value as HTMLDialogElement | null)?.close();
  }
}
</script>

<style scoped>
.builder { display: grid; grid-template-columns: minmax(0, 1fr) 330px; gap: 26px 40px; align-items: start; }
.top { grid-column: 1 / -1; display: grid; gap: 20px; }
.steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin: 0; padding: 0; list-style: none; }
.steps button { display: flex; align-items: center; gap: 10px; width: 100%; min-height: 44px; padding: 10px 0 0; border-top: 6px solid var(--line); font-weight: 700; color: var(--muted); transition: border-color 300ms ease; }
.steps b { display: grid; place-items: center; width: 30px; height: 30px; flex: none; border-radius: 50%; background: var(--grape-100); }
.steps .done { border-color: var(--grape-600); color: var(--ink); }
.steps .done b { color: #fff; background: var(--grape-600); }
.steps .current { border-color: var(--pumpkin); color: var(--ink); }
.steps .current b { background: var(--pumpkin); }

form { display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px; }
.panel { animation: arrive 300ms ease both; }
.panel.card { display: grid; grid-template-columns: minmax(0, 1fr); gap: 22px; }
@keyframes arrive { from { opacity: 0; transform: translateX(24px); } }

.pair { display: grid; grid-template-columns: minmax(0, 1fr) 190px; gap: 18px; }
.photo-row { display: flex; align-items: center; gap: 20px; padding: 20px; border: 3px dashed var(--grape-300); border-radius: 20px; }
.photo-row img { width: 116px; height: 116px; object-fit: cover; border-radius: 18px; }
.photo-row p { margin: 4px 0 14px; color: var(--muted); }
.photo-row .notice-error { margin: 16px 0 0; color: var(--bad); }
.photo-actions { display: flex; align-items: center; gap: 18px; }
.photo-actions label:focus-within { outline: 3px solid var(--pumpkin); outline-offset: 3px; }

.address { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 18px; }
.w2 { grid-column: span 2; }
.w3 { grid-column: span 3; }
.w4 { grid-column: span 4; }

.review { display: grid; gap: 0; margin: 0; }
.review div { display: grid; grid-template-columns: 90px minmax(0, 1fr) auto; gap: 14px; align-items: start; padding: 14px 0; border-top: 2px solid var(--line); }
dt { color: var(--muted); }
dd { margin: 0; font-weight: 700; overflow-wrap: anywhere; }
.when::first-letter { text-transform: uppercase; }
.multiline { white-space: pre-line; }

.actions { position: sticky; z-index: 5; bottom: 0; display: flex; gap: 12px; padding: 14px 0 20px; background: var(--grape-50); }
.next { min-width: 190px; margin-left: auto; }

.stage { color: #fff; }
.stage-inner { display: grid; justify-items: center; gap: 22px; padding: 28px 24px; border-radius: 32px; background: var(--grape-700); }
.stage-phone { width: min(236px, 32vh); }
.stage p { margin: 0; text-align: center; }
.stage .btn-soft { --edge: var(--grape-300); }
.stage .btn-primary { --edge: var(--pumpkin-edge); }
aside.stage { position: sticky; top: 92px; }
dialog.stage { width: min(340px, calc(100vw - 28px)); max-height: 96dvh; padding: 0; border: none; border-radius: 32px; background: none; }
dialog.stage::backdrop { background: rgba(29, 10, 56, 0.75); }
dialog.stage[open] { animation: rise 320ms var(--spring); }
@keyframes rise { from { opacity: 0; transform: translateY(60px) scale(0.94); } }

@media (max-width: 999px) {
  .builder { grid-template-columns: minmax(0, 1fr); }
  .stage-phone { width: min(230px, 34vh); }
}
@media (max-width: 860px) {
  .actions { bottom: calc(70px + env(safe-area-inset-bottom)); }
  .typing .actions { position: static; }
}
@media (max-width: 560px) {
  .steps { gap: 6px; }
  .steps button { flex-direction: column; gap: 4px; font-size: 0.78rem; }
  .pair { grid-template-columns: minmax(0, 1fr); }
  .w3, .w4 { grid-column: 1 / -1; }
  .w2 { grid-column: span 3; }
  .photo-row { flex-direction: column; align-items: flex-start; }
  .actions { gap: 8px; }
  .actions .btn { flex: 1; min-width: 0; padding-inline: 0.5rem; font-size: 0.95rem; }
  .actions .btn svg { display: none; }
}
</style>
