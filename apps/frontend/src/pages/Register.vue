<template>
  <AuthScene>
    <form class="auth-form" @submit.prevent="submit">
      <h2 class="title-sm">Criar sua conta</h2>

      <label class="field">
        Seu nome
        <input v-model.trim="name" autocomplete="name" required />
      </label>
      <label class="field">
        E-mail
        <input v-model="email" type="email" autocomplete="email" required />
      </label>
      <label class="field">
        Senha
        <input v-model="password" type="password" autocomplete="new-password" minlength="6" required />
        <small>Use pelo menos 6 caracteres.</small>
      </label>

      <p v-if="error" class="notice notice-error" role="alert">{{ error }}</p>
      <button class="btn btn-primary btn-block" :disabled="loading">
        {{ loading ? 'Criando conta...' : 'Criar conta' }}
      </button>
      <p class="switch">
        Já tem conta?
        <RouterLink class="link" :to="{ name: 'login', query: route.query }">Entrar</RouterLink>
      </p>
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

const name = ref('');
const email = ref('');
const password = ref('');
const loading = ref(false);
const error = ref('');
const router = useRouter();
const route = useRoute();
const auth = useAuthStore();

async function submit() {
  loading.value = true;
  error.value = '';

  try {
    await AuthService.register(name.value, email.value, password.value);
    await auth.login(email.value, password.value);
    await router.replace((route.query.redirect as string) || { name: 'dashboard' });
  } catch (requestError) {
    error.value = getErrorMessage(requestError, 'Não foi possível criar a conta. Tente de novo.');
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
.auth-form { display: grid; gap: 18px; }
.switch { margin: 0; text-align: center; }
</style>
