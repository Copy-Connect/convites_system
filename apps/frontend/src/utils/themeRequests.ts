import type { ThemeRequest, ThemeRequestStatus } from '@/services/ThemeRequestsService';

export const themeRequestStatus: Record<ThemeRequestStatus, { label: string; class: string }> = {
  PENDING: { label: 'Em análise', class: 'is-pending' },
  APPROVED: { label: 'Aprovado', class: 'is-progress' },
  AVAILABLE: { label: 'Já está no site', class: 'is-completed' },
  REJECTED: { label: 'Não aprovado', class: 'is-canceled' },
};

const DEADLINE_MS = 48 * 60 * 60 * 1000;

/** Prazo de 48 horas, contado da aprovação. */
export function getThemeRequestDeadline({ status, decidedAt }: ThemeRequest): string {
  if (status !== 'APPROVED' || !decidedAt) {
    return '';
  }

  return new Date(new Date(decidedAt).getTime() + DEADLINE_MS).toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatPlainDate(date: string): string {
  return date.split('-').reverse().join('/');
}
