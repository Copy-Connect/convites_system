<template>
  <AuthScene>
    <div class="auth-form">
      <template v-if="confirmed">
        <h2 class="title-sm">E-mail confirmado</h2>
        <p>Tudo certo. Agora é só entrar com seu e-mail e sua senha.</p>
        <RouterLink class="btn btn-primary btn-block" :to="{ name: 'login' }">Entrar</RouterLink>
      </template>
      <template v-else>
        <h2 class="title-sm">Confirmar e-mail</h2>
        <p>Toque no botão para confirmar que este e-mail é seu. Se você não criou uma conta no ConviPlay, feche esta página.</p>
        <p v-if="error" class="notice notice-error" role="alert">
          {{ error }} Se já confirmou, é só entrar. Se não, entre com sua senha para receber outro link.
        </p>
        <button v-if="!error" type="button" class="btn btn-primary btn-block" :disabled="loading" @click="confirm">
          {{ loading ? 'Confirmando...' : 'Confirmar meu e-mail' }}
        </button>
        <RouterLink v-else class="btn btn-primary btn-block" :to="{ name: 'login' }">Ir para a entrada</RouterLink>
      </template>
    </div>
  </AuthScene>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import AuthScene from '@/components/AuthScene.vue';
import { AuthService } from '@/services/AuthService';
import { getErrorMessage } from '@/utils/requestError';

const token = useRoute().hash.slice(1);
const loading = ref(false);
const confirmed = ref(false);
const error = ref('');

// Espera o toque: alguns antivírus abrem os links dos e-mails sozinhos.
async function confirm() {
  loading.value = true;

  try {
    await AuthService.confirmEmail(token);
    confirmed.value = true;
  } catch (requestError) {
    error.value = getErrorMessage(requestError, 'Não foi possível confirmar agora.');
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
.auth-form { display: grid; gap: 18px; }
.auth-form p { margin: 0; }
</style>
