<template>
  <AuthScene>
    <div v-if="sent" class="auth-form">
      <h2 class="title-sm">Veja seu e-mail</h2>
      <p>
        Se <strong>{{ email }}</strong> tiver uma conta, o link para criar uma senha nova chega em alguns minutos. Ele vale por 1 hora.
      </p>
      <p>Não chegou? Olhe a caixa de spam.</p>
      <RouterLink class="btn btn-primary btn-block" :to="{ name: 'login' }">Voltar para a entrada</RouterLink>
    </div>

    <form v-else class="auth-form" @submit.prevent="submit">
      <h2 class="title-sm">Esqueceu a senha?</h2>
      <p>Digite o e-mail da sua conta. Vamos enviar um link para você criar uma senha nova.</p>
      <label class="field">
        E-mail
        <input v-model.trim="email" type="email" autocomplete="email" required />
      </label>
      <p v-if="error" class="notice notice-error" role="alert">{{ error }}</p>
      <button class="btn btn-primary btn-block" :disabled="loading">{{ loading ? 'Enviando...' : 'Enviar link' }}</button>
      <p class="switch"><RouterLink class="link" :to="{ name: 'login' }">Voltar para a entrada</RouterLink></p>
    </form>
  </AuthScene>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import AuthScene from '@/components/AuthScene.vue';
import { AuthService } from '@/services/AuthService';
import { getErrorMessage } from '@/utils/requestError';

const email = ref('');
const loading = ref(false);
const sent = ref(false);
const error = ref('');

async function submit() {
  loading.value = true;
  error.value = '';

  try {
    await AuthService.requestRecovery(email.value);
    sent.value = true;
  } catch (requestError) {
    error.value = getErrorMessage(requestError, 'Não foi possível enviar agora. Tente de novo.');
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
.auth-form { display: grid; gap: 18px; }
.auth-form p { margin: 0; overflow-wrap: anywhere; }
.switch { text-align: center; }
</style>
