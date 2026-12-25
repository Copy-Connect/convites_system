<template>
  <div class="editor">
    <label class="field">
      Já tem uma lista pronta em uma loja?
      <input
        v-model="model.giftListUrl"
        inputmode="url"
        autocomplete="off"
        placeholder="Cole o link da lista"
        @change="tidy($event, (url) => (model.giftListUrl = url))"
        @input="clearError"
      />
      <small>Serve Amazon, Mercado Livre e outras. A lista precisa estar pública para os convidados abrirem.</small>
    </label>

    <TransitionGroup name="row" tag="ul">
      <li v-for="(gift, index) in model.gifts" :key="keyOf(gift)">
        <label class="field">
          Presente {{ index + 1 }}
          <input v-model="gift.name" maxlength="120" autocomplete="off" placeholder="Ex.: Boneco do Hulk" :required="!!gift.url" />
        </label>
        <label class="field">
          Link do produto (opcional)
          <input
            v-model="gift.url"
            inputmode="url"
            autocomplete="off"
            placeholder="Cole o link de qualquer loja"
            @change="tidy($event, (url) => (gift.url = url))"
            @input="clearError"
          />
        </label>
        <button class="remove" type="button" :aria-label="`Remover presente ${index + 1}`" @click="model.gifts.splice(index, 1)">
          <AppIcon name="close" />
        </button>
      </li>
    </TransitionGroup>

    <button v-if="model.gifts.length < 40" ref="addRef" class="btn btn-soft" type="button" @click="add">
      <AppIcon name="plus" />Adicionar presente
    </button>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref, toRaw } from 'vue';
import AppIcon from './AppIcon.vue';
import type { Gift } from '@/models/Order';
import { cleanUrl } from '@/utils/gifts';

const model = defineModel<{ giftListUrl: string; gifts: Gift[] }>({ required: true });
const addRef = ref<HTMLElement | null>(null);

// Presentes novos ainda não têm id; a chave precisa acompanhar o item, não a posição.
const keys = new WeakMap<Gift, number>();
let nextKey = 0;
function keyOf(gift: Gift) {
  const raw = toRaw(gift);
  if (!keys.has(raw)) {
    keys.set(raw, nextKey++);
  }
  return keys.get(raw);
}

async function add() {
  model.value.gifts.push({ name: '', url: '' });
  await nextTick();
  const rows = addRef.value?.parentElement?.querySelectorAll('li');
  rows?.[rows.length - 1]?.querySelector('input')?.focus();
}

function tidy(event: Event, assign: (url: string) => void) {
  const input = event.target as HTMLInputElement;
  const url = cleanUrl(input.value);
  if (url === null) {
    input.setCustomValidity('Cole o endereço completo, começando com https://');
    input.reportValidity();
    return;
  }

  input.setCustomValidity('');
  assign(url);
}

function clearError(event: Event) {
  (event.target as HTMLInputElement).setCustomValidity('');
}
</script>

<style scoped>
.editor { display: grid; grid-template-columns: minmax(0, 1fr); gap: 18px; justify-items: start; }
.editor > .field, ul { width: 100%; }
ul { display: grid; gap: 14px; margin: 0; padding: 0; list-style: none; }
ul:empty { display: none; }
li { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) 44px; gap: 12px; align-items: end; padding: 16px; border-radius: 18px; background: var(--grape-50); }
.remove { display: grid; place-items: center; width: 44px; height: 50px; padding: 0; border-radius: 12px; color: var(--muted); }
.remove:hover { color: var(--bad); background: var(--bad-soft); }
.row-enter-active { transition: transform 260ms var(--spring), opacity 180ms ease; }
.row-enter-from { opacity: 0; transform: translateY(-10px) scale(0.97); }
@media (max-width: 640px) {
  li { grid-template-columns: minmax(0, 1fr) 44px; }
  li .field:nth-child(2) { grid-column: 1 / -1; grid-row: 2; }
}
</style>
