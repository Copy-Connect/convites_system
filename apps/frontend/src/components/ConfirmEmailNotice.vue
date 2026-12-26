<template>
  <div class="confirm">
    <h2 class="title-sm">Confirme seu e-mail</h2>
    <p>
      Enviamos um link para <strong>{{ email }}</strong>. Abra a mensagem, toque em “Confirmar e-mail” e depois entre na sua conta.
    </p>
    <p>Não chegou? Olhe a caixa de spam. O link pode levar alguns minutos.</p>
    <p v-if="error" class="notice notice-error" role="alert">{{ error }}</p>
    <p v-else-if="resent" class="notice" role="status">Pedido recebido. Se passou um minuto desde o último envio, um link novo está a caminho.</p>
    <button type="button" class="btn btn-primary btn-block" @click="emit('done')">Já confirmei, quero entrar</button>
    <button type="button" class="link" :disabled="sending" @click="resend">
      {{ sending ? 'Enviando...' : 'Enviar o link de novo' }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { AuthService } from '@/services/AuthService';
import { getErrorMessage } from '@/utils/requestError';

const props = defineProps<{ email: string }>();
const emit = defineEmits<{ done: [] }>();
const sending = ref(false);
const resent = ref(false);
const error = ref('');

async function resend() {
  sending.value = true;
  resent.value = false;
  error.value = '';

  try {
    await AuthService.resendConfirmation(props.email);
    resent.value = true;
  } catch (requestError) {
    error.value = getErrorMessage(requestError, 'Não foi possível enviar agora. Tente de novo.');
  } finally {
    sending.value = false;
  }
}
</script>

<style scoped>
.confirm { display: grid; gap: 16px; }
.confirm p { margin: 0; overflow-wrap: anywhere; }
button.link { justify-self: center; min-height: 44px; padding: 0 8px; border: 0; background: none; font: inherit; cursor: pointer; }
</style>
