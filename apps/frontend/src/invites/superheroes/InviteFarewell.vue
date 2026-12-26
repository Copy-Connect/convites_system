<template>
  <div class="farewell" role="dialog" aria-modal="true" aria-labelledby="farewell-title" @keydown.esc="emit('close')" @keydown.tab.prevent>
    <ConfettiBurst v-if="going" />
    <div class="box">
      <h2 id="farewell-title">{{ going ? 'Obrigado! Até a festa!' : 'Obrigado por avisar!' }}</h2>
      <template v-if="going">
        <p>{{ joinNames(reply.going) }}: presença confirmada na festa de {{ name }}.</p>
        <p v-if="when" class="when">{{ when }}</p>
      </template>
      <p v-else>{{ name }} vai sentir a sua falta na festa.</p>
      <p v-if="going" class="small">Guarde este link: a data, o endereço e os presentes continuam aqui.</p>
      <button ref="closeRef" type="button" @click="emit('close')">Ver o convite de novo</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import ConfettiBurst from '@/components/ConfettiBurst.vue';
import { joinNames, type InviteReply } from './reply';

const props = defineProps<{ reply: InviteReply; name: string; when?: string }>();
const emit = defineEmits<{ close: [] }>();

const closeRef = ref<HTMLButtonElement | null>(null);
const going = computed(() => props.reply.going.length > 0);

onMounted(() => closeRef.value?.focus());
</script>

<style scoped>
.farewell { position: fixed; z-index: 20; inset: 0; display: grid; grid-template-columns: minmax(0, 1fr); place-items: center; padding: 20px; overflow-y: auto; overscroll-behavior: contain; background: rgba(3, 4, 10, 0.78); }
.box { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; width: min(440px, 100%); padding: 30px 24px; border: 2px solid var(--theme-highlight); border-radius: 26px; text-align: center; overflow-wrap: anywhere; color: #fff; background: color-mix(in srgb, var(--theme-panel-strong) 60%, #05060c); box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6); }
h2, p { margin: 0; line-height: 1.45; }
h2 { font-size: 1.8rem; line-height: 1.2; text-wrap: balance; }
p { font-size: 1.05rem; }
.when { font-weight: 850; color: var(--theme-highlight); }
.when::first-letter { text-transform: uppercase; }
.small { font-size: 0.95rem; opacity: 0.85; }
button { min-height: 56px; padding: 8px 16px; border: 0; border-radius: 16px; font-weight: 850; color: #14091f; background: var(--theme-highlight); }
</style>
