<template>
  <article class="order">
    <RouterLink
      class="art"
      :to="{ name: 'orders-show', params: { id: order.id } }"
      :style="{ backgroundImage: `url('${getThemePreview(theme.slug)}')`, fontFamily: theme.fontFamily }"
      :aria-label="`Abrir convite de ${order.name}`"
    >
      <span class="name"><strong v-fit-heading>{{ order.name }}</strong></span>
    </RouterLink>
    <div class="body">
      <span class="status-pill" :class="getOrderStatusClass(order)">{{ getOrderStatusLabel(order) }}</span>
      <p>
        {{ getOrderThemeLabel(order) }}
        <small>Criado em {{ formatDate(order.createdAt) }}</small>
      </p>
      <RouterLink class="btn btn-block" :class="state === 'canceled' ? 'btn-soft' : 'btn-primary'" :to="next.to">
        {{ next.label }}
      </RouterLink>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { Order } from '@/models/Order';
import { vFitHeading } from '@/invites/superheroes/fitHeading';
import { getSuperheroTheme } from '@/invites/superheroes/themes';
import '@/invites/superheroes/superhero-fonts.css';
import { getThemePreview } from '@/utils/artwork';
import {
  formatDate,
  getOrderNextStep,
  getOrderStatusClass,
  getOrderStatusLabel,
  getOrderThemeLabel,
  resolveOrderUiState,
} from '@/utils/orderPresentation';

const props = defineProps<{ order: Order }>();
const theme = computed(() => getSuperheroTheme(props.order.themeSlug));
const next = computed(() => getOrderNextStep(props.order));
const state = computed(() => resolveOrderUiState(props.order));
</script>

<style scoped>
.order { display: grid; grid-template-rows: auto 1fr; border: 2px solid var(--line); border-radius: var(--radius-lg); overflow: hidden; background: var(--paper); transition: transform 260ms var(--spring); }
.order:hover { transform: translateY(-6px) rotate(-0.6deg); }
.art { position: relative; display: flex; align-items: flex-end; height: 190px; color: #fff; background-position: 50% 25%; background-size: cover; }
.art:focus-visible { outline-offset: -5px; }
.name { width: 100%; padding: 46px 18px 14px; background: linear-gradient(transparent, rgba(12, 2, 28, 0.88)); }
.name strong { display: block; font-size: 2.1rem; font-weight: 400; line-height: 1.1; }
.body { display: grid; align-content: space-between; gap: 12px; padding: 16px 18px 22px; }
p { margin: 0; font-weight: 700; }
small { display: block; font-weight: 450; color: var(--muted); }
</style>
