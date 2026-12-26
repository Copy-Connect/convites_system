<template>
  <AuthScene>
    <form class="auth-form" @submit.prevent="submit">
      <h2 class="title-sm">Criar senha nova</h2>
      <label class="field">
        Senha nova
        <input v-model="password" type="password" autocomplete="new-password" minlength="8" maxlength="200" required />
        <small>Use pelo menos 8 caracteres. Os outros aparelhos vão precisar entrar de novo.</small>
      </label>
      <p v-if="error" class="notice notice-error" role="alert">{{ error }}</p>
      <button class="btn btn-primary btn-block" :disabled="loading">{{ loading ? 'Salvando...' : 'Salvar e entrar' }}</button>
      <p class="switch"><RouterLink class="link" :to="{ name: 'forgot-password' }">Pedir outro link</RouterLink></p>
    </form>
  </AuthScene>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import AuthScene from '@/components/AuthScene.vue';
import { AuthService } from '@/services/AuthService';
import { useAuthStore } from '@/stores/auth';
import { getErrorMessage } from '@/utils/requestError';

const router = useRouter();
const auth = useAuthStore();
const token = useRoute().hash.slice(1);
const password = ref('');
const loading = ref(false);
const error = ref('');

async function submit() {
  loading.value = true;
  error.value = '';

  try {
    auth.setUser((await AuthService.resetPassword(token, password.value)).user);
    await router.replace({ name: 'dashboard' });
  } catch (requestError) {
    error.value = getErrorMessage(requestError, 'Não foi possível salvar a senha agora. Tente de novo.');
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
.auth-form { display: grid; gap: 18px; }
.switch { margin: 0; text-align: center; }
</style>
