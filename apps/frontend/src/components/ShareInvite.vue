<template>
  <div class="share">
    <label class="field">
      Link do convite
      <input :value="url" readonly @focus="($event.target as HTMLInputElement).select()" />
    </label>
    <div class="actions">
      <a class="btn btn-primary" :href="whatsapp" target="_blank" rel="noopener">Enviar no WhatsApp</a>
      <button class="btn btn-soft" type="button" @click="copy">
        <AppIcon :name="copied ? 'check' : 'copy'" />{{ copied ? 'Link copiado' : 'Copiar link' }}
      </button>
      <a class="link" :href="url" target="_blank" rel="noopener">Abrir convite</a>
    </div>
    <p v-if="failed" class="notice notice-error" role="alert">Não foi possível copiar. Selecione o link e copie.</p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import AppIcon from './AppIcon.vue';

const props = defineProps<{ slug: string; name: string; when?: string }>();
const url = computed(() => `${window.location.origin}/i/${props.slug}`);
const whatsapp = computed(
  () => `https://wa.me/?text=${encodeURIComponent(`Você foi convidado para a festa de ${props.name}${props.when ? `: ${props.when}` : ''}! ${url.value}`)}`,
);
const copied = ref(false);
const failed = ref(false);

async function copy() {
  failed.value = false;
  try {
    await navigator.clipboard.writeText(url.value);
    copied.value = true;
    window.setTimeout(() => (copied.value = false), 2500);
  } catch {
    failed.value = true;
  }
}
</script>

<style scoped>
.share { display: grid; gap: 16px; }
.actions { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; }
@media (max-width: 480px) { .actions .btn { width: 100%; } }
</style>
