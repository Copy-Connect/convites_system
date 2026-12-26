<template>
  <section class="requests">
    <header>
      <h1 class="title">Peça um convite novo</h1>
      <p class="lede">Não achou o personagem que a criança ama? Conte para a gente qual é.</p>
      <RouterLink v-if="auth.user?.isAdmin" class="link" :to="{ name: 'theme-requests-admin' }">
        Responder os pedidos dos clientes
      </RouterLink>
    </header>

    <form class="card form" @submit.prevent="submit">
      <p class="notice deadline">Se o pedido for aprovado, o convite estará no site em até <strong>48 horas</strong>.</p>

      <label class="field">
        Tema ou personagem
        <input v-model.trim="form.theme" maxlength="100" placeholder="Ex.: Moranguinho" required />
      </label>
      <label class="field">
        Como você imagina? (opcional)
        <textarea v-model.trim="form.details" rows="4" maxlength="1000" placeholder="Cores, cena, música, versão do personagem..." />
      </label>
      <div class="pair">
        <label class="field">
          WhatsApp com DDD
          <input v-model.trim="form.phone" type="tel" inputmode="tel" autocomplete="tel-national" maxlength="20" placeholder="(21) 90000-0000" required />
        </label>
        <label class="field">
          Data da festa (opcional)
          <input v-model="form.partyDate" type="date" />
        </label>
      </div>

      <p v-if="error" class="notice notice-error" role="alert">{{ error }}</p>
      <p v-if="sent" class="notice notice-ok" role="status">Pedido enviado! Acompanhe a resposta aqui nesta página.</p>
      <button class="btn btn-primary" :disabled="sending">{{ sending ? 'Enviando...' : 'Enviar pedido' }}</button>
    </form>

    <section class="mine" aria-labelledby="mine-title">
      <h2 id="mine-title" class="title-sm">Seus pedidos</h2>
      <p v-if="loadError" class="notice notice-error" role="alert">{{ loadError }}</p>
      <p v-else-if="loaded && !requests.length" class="empty">Quando você fizer um pedido, a resposta aparece aqui.</p>
      <ul v-else>
        <li v-for="request in requests" :key="request.id">
          <div class="line">
            <strong>{{ request.theme }}</strong>
            <span class="status-pill" :class="themeRequestStatus[request.status].class">{{ themeRequestStatus[request.status].label }}</span>
          </div>
          <p v-if="getThemeRequestDeadline(request)">No site até {{ getThemeRequestDeadline(request) }}.</p>
          <p v-if="request.status === 'AVAILABLE'">
            <RouterLink class="link" :to="{ name: 'themes' }">Ver nos temas</RouterLink>
          </p>
          <p v-if="request.answer">{{ request.answer }}</p>
          <small>Pedido em {{ new Date(request.createdAt).toLocaleDateString('pt-BR') }}</small>
        </li>
      </ul>
    </section>
  </section>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import { useRoute } from 'vue-router';
import { ThemeRequestsService, type ThemeRequest } from '@/services/ThemeRequestsService';
import { useAuthStore } from '@/stores/auth';
import { getErrorMessage } from '@/utils/requestError';
import { getThemeRequestDeadline, themeRequestStatus } from '@/utils/themeRequests';

const route = useRoute();
const auth = useAuthStore();
const form = reactive({
  theme: typeof route.query.tema === 'string' ? route.query.tema.slice(0, 100) : '',
  details: '',
  phone: '',
  partyDate: '',
});
const requests = ref<ThemeRequest[]>([]);
const loaded = ref(false);
const loadError = ref('');
const sending = ref(false);
const sent = ref(false);
const error = ref('');

onMounted(async () => {
  try {
    requests.value = await ThemeRequestsService.list();
    loaded.value = true;
  } catch (requestError) {
    loadError.value = getErrorMessage(requestError, 'Não foi possível carregar seus pedidos. Recarregue a página.');
  }
});

async function submit() {
  sending.value = true;
  sent.value = false;
  error.value = '';

  try {
    requests.value.unshift(await ThemeRequestsService.create(form));
    sent.value = true;
    Object.assign(form, { theme: '', details: '', partyDate: '' });
  } catch (requestError) {
    error.value = getErrorMessage(requestError, 'Não foi possível enviar o pedido agora. Tente de novo.');
  } finally {
    sending.value = false;
  }
}
</script>

<style scoped>
.requests { display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 2fr); gap: 24px 40px; align-items: start; }
header { grid-column: 1 / -1; display: grid; justify-items: start; gap: 8px; }
.form { display: grid; gap: 18px; }
.form .btn { justify-self: start; }
.pair { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(210px, 100%), 1fr)); gap: 18px; }
.deadline { color: #803300; background: var(--pumpkin-soft); }
.notice-ok { color: var(--ok); background: var(--ok-soft); }
.empty { color: var(--muted); }
ul { display: grid; margin: 6px 0 0; padding: 0; list-style: none; }
li { display: grid; gap: 4px; padding: 14px 0; border-bottom: 2px solid var(--line); overflow-wrap: anywhere; }
li p { margin: 0; }
li small { color: var(--muted); }
.line { display: flex; align-items: center; justify-content: space-between; gap: 12px; }

@media (max-width: 860px) {
  .requests { grid-template-columns: minmax(0, 1fr); }
  .form .btn { justify-self: stretch; }
}
</style>
