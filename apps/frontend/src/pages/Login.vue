<template>
  <AuthScene>
    <ConfirmEmailNotice v-if="unconfirmed" :email="email" @done="unconfirmed = false" />
    <form v-else class="auth-form" @submit.prevent="submit">
      <h2 class="title-sm">Entrar na sua conta</h2>

      <label class="field">
        E-mail
        <input v-model="email" type="email" autocomplete="email" required />
      </label>
      <label class="field">
        Senha
        <input v-model="password" type="password" autocomplete="current-password" required />
      </label>

      <RouterLink class="link forgot" :to="{ name: 'forgot-password' }">Esqueci minha senha</RouterLink>

      <p v-if="error" class="notice notice-error" role="alert">{{ error }}</p>
      <button class="btn btn-primary btn-block" :disabled="loading">
        {{ loading ? 'Entrando...' : 'Entrar' }}
      </button>
      <p class="switch">
        Primeira vez aqui?
        <RouterLink class="link" :to="{ name: 'register', query: route.query }">Crie sua conta</RouterLink>
      </p>
    </form>
  </AuthScene>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import AuthScene from '@/components/AuthScene.vue';
import ConfirmEmailNotice from '@/components/ConfirmEmailNotice.vue';
import { useAuthStore } from '@/stores/auth';
import { getSafeRedirect } from '@/utils/redirect';
import { getErrorMessage, isEmailNotConfirmed } from '@/utils/requestError';

const email = ref('');
const password = ref('');
const loading = ref(false);
const error = ref('');
const unconfirmed = ref(false);
const router = useRouter();
const route = useRoute();
const auth = useAuthStore();

async function submit() {
  loading.value = true;
  error.value = '';

  try {
    await auth.login(email.value, password.value);
    await router.replace(getSafeRedirect(route.query.redirect));
  } catch (requestError) {
    if (isEmailNotConfirmed(requestError)) {
      unconfirmed.value = true;
      return;
    }
    error.value = getErrorMessage(requestError, 'Não foi possível entrar agora. Tente de novo.');
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
.auth-form { display: grid; gap: 18px; }
.forgot { justify-self: start; }
.switch { margin: 0; text-align: center; }
</style>
