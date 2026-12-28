/**
 * Preço mostrado nas páginas públicas. Quem cobra é o servidor, pela variável INVITE_PRICE_CENTS do painel:
 * ao mudar um, mude o outro e publique de novo.
 */
const PRICE_CENTS = 990;

const [whole, cents] = (PRICE_CENTS / 100).toFixed(2).split('.');
export const INVITE_PRICE = { whole, cents, label: `R$\u00a0${whole},${cents}` };
