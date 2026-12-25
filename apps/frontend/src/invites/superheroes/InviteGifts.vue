<template>
  <div class="gifts">
    <a v-if="order.giftListUrl" class="store-list" :href="order.giftListUrl" target="_blank" rel="noopener nofollow">
      Ver lista {{ getStoreLabel(order.giftListUrl) }}
    </a>

    <ul v-if="gifts.length">
      <li v-for="gift in gifts" :key="gift.id" :class="{ claimed: gift.claimed }">
        <strong>{{ gift.name }}</strong>

        <form v-if="choosing === gift.id" @submit.prevent="claim(gift)">
          <label>
            Seu nome
            <input v-model.trim="guestName" minlength="2" maxlength="80" autocomplete="name" required />
          </label>
          <small>Só a família vê quem escolheu.</small>
          <div class="actions">
            <button class="main" :disabled="busy">{{ busy ? 'Reservando...' : 'Confirmar' }}</button>
            <button type="button" :disabled="busy" @click="choosing = ''">Cancelar</button>
          </div>
        </form>

        <div v-else class="actions">
          <a v-if="gift.url && (!gift.claimed || tokens[gift.id])" :href="gift.url" target="_blank" rel="noopener nofollow">
            Ver {{ getStoreLabel(gift.url) }}
          </a>
          <template v-if="tokens[gift.id]">
            <span class="tag">Você vai dar este</span>
            <button type="button" :disabled="busy" @click="release(gift)">Desistir</button>
          </template>
          <span v-else-if="gift.claimed" class="tag">Já escolhido</span>
          <button v-else class="main" type="button" @click="choose(gift.id)">Vou dar este</button>
        </div>
      </li>
    </ul>

    <p v-if="feedback" role="status">{{ feedback }}</p>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref } from 'vue';
import type { Order, PublicGift } from '@/models/Order';
import { InvitesService } from '@/services/InvitesService';
import { getStoreLabel } from '@/utils/gifts';
import { getErrorMessage } from '@/utils/requestError';

const props = defineProps<{ order: Order; publicSlug?: string }>();

const storageKey = `presentes:${props.publicSlug}`;
const gifts = ref((props.order.gifts ?? []).map((gift) => ({ ...gift }) as PublicGift));
const tokens = ref<Record<string, string>>(props.publicSlug ? readTokens() : {});
const guestName = ref('');
const choosing = ref('');
const busy = ref(false);
const feedback = ref('');

// Se a família refez a lista ou a reserva caiu, o comprovante guardado não vale mais.
for (const id of Object.keys(tokens.value)) {
  if (!gifts.value.some((gift) => gift.id === id && gift.claimed)) {
    delete tokens.value[id];
  }
}

function readTokens(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(storageKey) || '{}');
  } catch {
    return {};
  }
}

function saveTokens() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(tokens.value));
  } catch {
    // Sem armazenamento, a reserva vale igual; só não dá para desistir depois de recarregar.
  }
}

async function choose(giftId: string) {
  feedback.value = '';
  if (!props.publicSlug) {
    feedback.value = 'Esta é uma prévia: os presentes só são reservados no link enviado aos convidados.';
    return;
  }

  choosing.value = giftId;
  await nextTick();
  document.querySelector<HTMLInputElement>('.gifts form input')?.focus();
}

async function refresh() {
  try {
    gifts.value = (await InvitesService.get(props.publicSlug!)).gifts as PublicGift[];
  } catch {
    // Mantém a lista atual; a mensagem do erro original continua na tela.
  }
}

async function claim(gift: PublicGift) {
  if (busy.value) {
    return;
  }
  busy.value = true;
  feedback.value = '';

  try {
    const { token } = await InvitesService.claimGift(props.publicSlug!, gift.id, guestName.value);
    tokens.value[gift.id] = token;
    gift.claimed = true;
    saveTokens();
    feedback.value = 'Presente reservado!';
  } catch (requestError) {
    feedback.value = getErrorMessage(requestError, 'Não foi possível reservar agora. Tente de novo.');
    await refresh();
  } finally {
    choosing.value = '';
    busy.value = false;
  }
}

async function release(gift: PublicGift) {
  busy.value = true;
  feedback.value = '';

  try {
    await InvitesService.releaseGift(props.publicSlug!, gift.id, tokens.value[gift.id]);
    delete tokens.value[gift.id];
    gift.claimed = false;
    saveTokens();
    feedback.value = 'Reserva desfeita. O presente voltou para a lista.';
  } catch (requestError) {
    feedback.value = getErrorMessage(requestError, 'Não foi possível desfazer agora. Tente de novo.');
  } finally {
    busy.value = false;
  }
}
</script>

<style scoped>
.gifts { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; margin-top: 16px; }
ul { display: grid; gap: 10px; margin: 0; padding: 0; list-style: none; }
li { display: grid; gap: 10px; padding: 14px; border: 1px solid var(--theme-line); border-radius: 14px; background: rgba(0, 0, 0, 0.35); overflow-wrap: anywhere; }
.claimed > strong { opacity: 0.75; }
.actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
a, button { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; padding: 0 14px; border: 1px solid var(--theme-line); border-radius: 12px; font-weight: 700; color: #fff; background: rgba(0, 0, 0, 0.35); }
a:hover, button:hover { border-color: #fff; }
.main, .store-list { border-color: transparent; color: #14091f; background: var(--theme-highlight); }
.tag { padding: 0 4px; font-weight: 700; color: var(--theme-highlight); }
form, label { display: grid; gap: 8px; }
label { font-weight: 700; }
input { width: 100%; min-height: 48px; padding: 0 14px; border: 1px solid var(--theme-line); border-radius: 12px; color: #fff; background: rgba(0, 0, 0, 0.5); }
small { opacity: 0.85; }
p { margin: 0; font-weight: 600; }
</style>
