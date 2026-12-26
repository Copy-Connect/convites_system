<template>
  <section class="account">
    <header>
      <h1 class="title">Sua conta</h1>
      <p class="lede">{{ auth.user?.email }}</p>
    </header>

    <form class="card" @submit.prevent="submit">
      <h2 class="title-sm">Trocar a senha</h2>
      <label class="field">
        Senha atual
        <input v-model="currentPassword" type="password" autocomplete="current-password" required />
      </label>
      <label class="field">
        Senha nova
        <input v-model="newPassword" type="password" autocomplete="new-password" minlength="8" maxlength="200" required />
        <small>Use pelo menos 8 caracteres. Os outros aparelhos vão precisar entrar de novo.</small>
      </label>
      <p v-if="error" class="notice notice-error" role="alert">{{ error }}</p>
      <p v-if="changed" class="notice" role="status">Senha trocada.</p>
      <button class="btn btn-primary" :disabled="saving">{{ saving ? 'Salvando...' : 'Trocar senha' }}</button>
    </form>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { AuthService } from '@/services/AuthService';
import { useAuthStore } from '@/stores/auth';
import { getErrorMessage } from '@/utils/requestError';

const auth = useAuthStore();
const currentPassword = ref('');
const newPassword = ref('');
const saving = ref(false);
const changed = ref(false);
const error = ref('');

async function submit() {
  saving.value = true;
  changed.value = false;
  error.value = '';

  try {
    await AuthService.changePassword(currentPassword.value, newPassword.value);
    changed.value = true;
    currentPassword.value = '';
    newPassword.value = '';
  } catch (requestError) {
    error.value = getErrorMessage(requestError, 'Não foi possível trocar a senha agora. Tente de novo.');
  } finally {
    saving.value = false;
  }
}
</script>

<style scoped>
.account { display: grid; gap: 22px; max-width: 520px; }
header { display: grid; gap: 6px; }
.card { display: grid; gap: 18px; }
</style>
