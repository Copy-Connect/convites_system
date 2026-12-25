<template>
  <section class="show">
    <p v-if="error" class="notice notice-error" role="alert">
      {{ error }} <RouterLink class="link" :to="{ name: 'orders-index' }">Voltar aos convites</RouterLink>
    </p>
    <p v-else-if="!order" class="notice">Carregando convite...</p>

    <template v-else>
      <header>
        <h1 class="title">{{ getOrderTitle(order) }}</h1>
        <span class="status-pill" :class="getOrderStatusClass(order)">{{ getOrderStatusLabel(order) }}</span>
      </header>

      <aside class="stage">
        <div class="stage-phone">
          <InvitePhone :theme-slug="order.themeSlug" :name="order.name" :age="order.age" :photo="order.inviteImageUrl" :when="formatPartySchedule(order)" />
        </div>
        <RouterLink class="btn btn-soft" :to="{ name: 'orders-invite-preview', params: { id: order.id } }">
          <AppIcon name="play" />Abrir em tela cheia
        </RouterLink>
      </aside>

      <div class="details">
        <article class="card">
          <ShareInvite v-if="state === 'completed' && order.slug" :slug="order.slug" :name="order.name" :when="formatPartySchedule(order)" />
          <div v-else class="next">
            <h2 class="title-sm">{{ nextStep.title }}</h2>
            <p>{{ nextStep.text }}</p>
            <RouterLink
              v-if="state !== 'canceled'"
              class="btn btn-primary"
              :to="{ name: 'orders-checkout', params: { id: order.id } }"
            >
              {{ nextStep.action }}
            </RouterLink>
            <RouterLink v-else class="btn btn-primary" :to="{ name: 'orders-new', query: { tema: order.themeSlug } }">
              Criar outro convite
            </RouterLink>
          </div>
        </article>

        <article class="card">
          <h2 class="title-sm">
            {{ rsvps.length ? `${rsvps.length} ${rsvps.length === 1 ? 'presença confirmada' : 'presenças confirmadas'}` : 'Presenças' }}
          </h2>
          <p v-if="rsvpsError" class="notice notice-error">Não foi possível carregar as presenças.</p>
          <ul v-else-if="rsvps.length" class="guests">
            <li v-for="guest in rsvps" :key="guest.id">
              <b>{{ guest.name }}</b> {{ guest.age }} {{ guest.age === 1 ? 'ano' : 'anos' }}
            </li>
          </ul>
          <p v-else class="muted">Quem confirmar pelo convite aparece aqui.</p>
        </article>

        <PartyDateCard :order="order" @updated="order = $event" />

        <GiftListCard v-if="order.id" :order-id="order.id" />

        <article class="card">
          <h2 class="title-sm">Dados da festa</h2>
          <dl>
            <div><dt>Tema</dt><dd>{{ getOrderThemeLabel(order) }}</dd></div>
            <div><dt>Idade</dt><dd>{{ order.age || '--' }}</dd></div>
            <div><dt>Local</dt><dd class="multiline">{{ formatOrderAddress(order) || 'Não informado' }}</dd></div>
            <div v-if="gifts.length"><dt>Ideias de presentes</dt><dd>{{ gifts.join(', ') }}</dd></div>
            <div v-if="order.possibleGuests?.length">
              <dt>Convidados</dt><dd>{{ order.possibleGuests.map(formatGuestLabel).join(', ') }}</dd>
            </div>
            <div><dt>Criado em</dt><dd>{{ formatDate(order.createdAt, true) }}</dd></div>
          </dl>
        </article>
      </div>
    </template>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import AppIcon from '@/components/AppIcon.vue';
import GiftListCard from '@/components/GiftListCard.vue';
import InvitePhone from '@/components/InvitePhone.vue';
import PartyDateCard from '@/components/PartyDateCard.vue';
import ShareInvite from '@/components/ShareInvite.vue';
import type { Order, OrderRsvp } from '@/models/Order';
import { OrdersService } from '@/services/OrdersService';
import { formatGuestLabel, formatOrderAddress, parseGiftIdeas } from '@/utils/orderInvite';
import {
  formatDate,
  getOrderStatusClass,
  getOrderStatusLabel,
  getOrderThemeLabel,
  getOrderTitle,
  resolveOrderUiState,
} from '@/utils/orderPresentation';
import { formatPartySchedule } from '@/utils/partyDate';
import { getErrorMessage } from '@/utils/requestError';

const route = useRoute();
const order = ref<Order | null>(null);
const rsvps = ref<OrderRsvp[]>([]);
const rsvpsError = ref(false);
const error = ref('');

const state = computed(() => (order.value ? resolveOrderUiState(order.value) : 'pending_payment'));
const gifts = computed(() => parseGiftIdeas(order.value?.giftIdeas));
const nextStep = computed(() => {
  if (state.value === 'canceled') {
    return { title: 'Este convite foi cancelado', text: 'O pagamento não foi concluído.', action: '' };
  }

  return state.value === 'in_progress'
    ? { title: 'Pagamento confirmado', text: 'Agora gere o link para enviar aos convidados.', action: 'Gerar link' }
    : { title: 'Falta só o pagamento', text: 'Depois de pago, você recebe o link para enviar aos convidados.', action: 'Ir para o pagamento' };
});

onMounted(async () => {
  const orderId = String(route.params.id);

  try {
    order.value = await OrdersService.get(orderId);
  } catch (requestError) {
    error.value = getErrorMessage(requestError, 'Não foi possível abrir este convite.');
    return;
  }

  try {
    rsvps.value = await OrdersService.listRsvps(orderId);
  } catch {
    rsvpsError.value = true;
  }
});
</script>

<style scoped>
.show { display: grid; grid-template-columns: 330px minmax(0, 1fr); gap: 26px 40px; align-items: start; }
.show > .notice, header { grid-column: 1 / -1; }
header { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 18px; }
.title { overflow-wrap: anywhere; }
.stage { position: sticky; top: 92px; display: grid; justify-items: center; gap: 22px; padding: 28px 24px; border-radius: 32px; background: var(--grape-700); }
.stage .btn-soft { --edge: var(--grape-300); }
.stage-phone { width: min(230px, 34vh); }
.details { display: grid; gap: 20px; }
.next { display: grid; justify-items: start; gap: 8px; }
.next p, .muted { margin: 0 0 8px; color: var(--muted); }
.card > .title-sm { margin-bottom: 14px; }
.guests { display: flex; flex-wrap: wrap; gap: 10px; margin: 0; padding: 0; list-style: none; }
.guests li { padding: 8px 14px; border-radius: 14px; background: var(--grape-100); overflow-wrap: anywhere; }
dl { margin: 0; }
dl div { display: grid; grid-template-columns: 110px minmax(0, 1fr); gap: 14px; padding: 12px 0; border-top: 2px solid var(--line); }
dt { color: var(--muted); }
dd { margin: 0; font-weight: 650; overflow-wrap: anywhere; }
.multiline { white-space: pre-line; }

@media (max-width: 860px) {
  .show { grid-template-columns: minmax(0, 1fr); }
  .stage { position: static; order: 1; }
}
</style>
