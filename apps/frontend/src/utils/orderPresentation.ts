import type { Order } from '@/models/Order';
import { superheroThemeOptions } from '@/invites/superheroes/catalog';

export type OrderUiState = 'pending_payment' | 'in_progress' | 'completed' | 'canceled';

function normalizeStatus(value?: string | null) {
  return (value || '').toUpperCase();
}

export function resolveOrderUiState(order: Order): OrderUiState {
  const orderStatus = normalizeStatus(order.status);
  const paymentStatus = normalizeStatus(order.paymentStatus);

  if (orderStatus === 'CANCELED' || paymentStatus === 'FAILED') {
    return 'canceled';
  }

  if (orderStatus === 'GENERATED') {
    return 'completed';
  }

  if (paymentStatus === 'PAID' || orderStatus === 'PAID') {
    return 'in_progress';
  }

  return 'pending_payment';
}

export function getOrderStatusLabel(order: Order) {
  switch (resolveOrderUiState(order)) {
    case 'completed':
      return 'Convite pronto';
    case 'in_progress':
      return 'Pago';
    case 'canceled':
      return 'Cancelado';
    default:
      return 'Aguardando pagamento';
  }
}

export function getOrderStatusClass(order: Order) {
  switch (resolveOrderUiState(order)) {
    case 'completed':
      return 'is-completed';
    case 'in_progress':
      return 'is-progress';
    case 'canceled':
      return 'is-canceled';
    default:
      return 'is-pending';
  }
}

/** O que o cliente deve fazer agora com este convite. */
export function getOrderNextStep(order: Order) {
  const params = { id: String(order.id) };

  switch (resolveOrderUiState(order)) {
    case 'pending_payment':
      return { label: 'Pagar', to: { name: 'orders-checkout', params } };
    case 'in_progress':
      return { label: 'Gerar link', to: { name: 'orders-checkout', params } };
    case 'completed':
      return { label: 'Enviar convite', to: { name: 'orders-show', params } };
    default:
      return { label: 'Ver detalhes', to: { name: 'orders-show', params } };
  }
}

export function getOrderThemeLabel(order: Order) {
  const themeSlug = (order.themeSlug || '').trim().toLowerCase();
  const catalogTheme = superheroThemeOptions.find((theme) => theme.slug === themeSlug);

  return order.themeName || catalogTheme?.name || order.themeSlug || 'Tema não informado';
}

export function getOrderCode(order: Order) {
  const value = order.slug || order.id;
  return value ? `#${String(value).toUpperCase()}` : '#PENDENTE';
}

export function getOrderTitle(order: Order) {
  return `Convite de ${order.name}`;
}

export function formatMoney(amountCents?: number | null) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format((amountCents ?? 0) / 100);
}

export function formatDate(value?: string, withTime = false) {
  if (!value) {
    return '--';
  }

  return new Intl.DateTimeFormat(
    'pt-BR',
    withTime
      ? {
          dateStyle: 'short',
          timeStyle: 'short',
        }
      : {
          dateStyle: 'short',
        },
  ).format(new Date(value));
}
