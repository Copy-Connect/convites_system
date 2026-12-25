<template>
  <article class="card">
    <header>
      <h2 class="title-sm">Lista de presentes</h2>
      <button v-if="list && !editing" class="link" type="button" @click="edit">
        {{ list.gifts.length || list.giftListUrl ? 'Editar lista' : 'Criar lista' }}
      </button>
    </header>

    <form v-if="editing" @submit.prevent="save">
      <GiftListEditor v-model="draft" />
      <p v-if="removedClaims.length" class="notice">
        Ao salvar, você remove {{ removedClaims.join(', ') }}, que já {{ removedClaims.length === 1 ? 'foi reservado' : 'foram reservados' }}.
        Avise quem reservou.
      </p>
      <p v-if="error" class="notice notice-error" role="alert">{{ error }}</p>
      <div class="actions">
        <button class="btn btn-primary" :disabled="saving">{{ saving ? 'Salvando...' : 'Salvar lista' }}</button>
        <button class="btn" type="button" :disabled="saving" @click="editing = false">Cancelar</button>
      </div>
    </form>

    <p v-else-if="error" class="notice notice-error" role="alert">
      {{ error }} <button class="link" type="button" @click="load">Tentar de novo</button>
    </p>
    <p v-else-if="!list" class="muted">Carregando lista...</p>
    <template v-else>
      <p v-if="list.giftListUrl">
        <a class="link" :href="list.giftListUrl" target="_blank" rel="noopener">Ver lista {{ getStoreLabel(list.giftListUrl) }}</a>
      </p>
      <ul v-if="list.gifts.length">
        <li v-for="gift in list.gifts" :key="gift.id">
          <span>
            <b>{{ gift.name }}</b>
            <a v-if="gift.url" class="link" :href="gift.url" target="_blank" rel="noopener">Ver {{ getStoreLabel(gift.url) }}</a>
          </span>
          <span class="status-pill" :class="gift.claimedBy ? 'is-completed' : 'is-progress'">
            {{ gift.claimedBy ? `Reservado por ${gift.claimedBy}` : 'Disponível' }}
          </span>
          <button v-if="gift.claimedBy" class="link" type="button" :aria-label="`Liberar ${gift.name}`" @click="release(gift.id)">
            Liberar
          </button>
        </li>
      </ul>
      <p v-else-if="!list.giftListUrl" class="muted">
        Coloque produtos de qualquer loja. Os convidados reservam no convite e ninguém repete presente.
      </p>
    </template>
  </article>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import GiftListEditor from './GiftListEditor.vue';
import type { Gift, GiftList } from '@/models/Order';
import { OrdersService } from '@/services/OrdersService';
import { getStoreLabel } from '@/utils/gifts';
import { getErrorMessage } from '@/utils/requestError';

const props = defineProps<{ orderId: string }>();
const list = ref<GiftList | null>(null);
const draft = ref<{ giftListUrl: string; gifts: Gift[] }>({ giftListUrl: '', gifts: [] });
const editing = ref(false);
const saving = ref(false);
const error = ref('');

const kept = computed(() => draft.value.gifts.filter((gift) => gift.name.trim()));
const removedClaims = computed(() =>
  (list.value?.gifts ?? [])
    .filter((gift) => gift.claimedBy && !kept.value.some(({ id }) => id === gift.id))
    .map((gift) => gift.name),
);

async function load() {
  error.value = '';
  try {
    list.value = await OrdersService.getGiftList(props.orderId);
  } catch (requestError) {
    error.value = getErrorMessage(requestError, 'Não foi possível carregar a lista.');
  }
}

function edit() {
  draft.value = {
    giftListUrl: list.value?.giftListUrl ?? '',
    gifts: (list.value?.gifts ?? []).map(({ id, name, url }) => ({ id, name, url })),
  };
  if (!draft.value.gifts.length) {
    draft.value.gifts.push({ name: '', url: '' });
  }
  error.value = '';
  editing.value = true;
}

async function save() {
  saving.value = true;
  error.value = '';
  try {
    list.value = await OrdersService.updateGiftList(props.orderId, {
      giftListUrl: draft.value.giftListUrl,
      gifts: kept.value,
    });
    editing.value = false;
  } catch (requestError) {
    error.value = getErrorMessage(requestError, 'Não foi possível salvar a lista. Tente de novo.');
  } finally {
    saving.value = false;
  }
}

async function release(giftId: string) {
  error.value = '';
  try {
    list.value = await OrdersService.releaseGift(props.orderId, giftId);
  } catch (requestError) {
    error.value = getErrorMessage(requestError, 'Não foi possível liberar o presente.');
  }
}

onMounted(load);
</script>

<style scoped>
header { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; margin-bottom: 12px; }
form { display: grid; grid-template-columns: minmax(0, 1fr); gap: 18px; }
.actions { display: flex; flex-wrap: wrap; gap: 12px; }
p { margin: 0; }
p + ul { margin-top: 14px; }
.muted { color: var(--muted); }
ul { margin: 0; padding: 0; list-style: none; }
li { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 16px; padding: 12px 0; border-top: 2px solid var(--line); }
li > span:first-child { display: flex; flex: 1; flex-wrap: wrap; gap: 2px 12px; min-width: 0; overflow-wrap: anywhere; }
.status-pill { max-width: 100%; white-space: normal; overflow-wrap: anywhere; }
</style>
