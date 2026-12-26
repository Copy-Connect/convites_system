const DEFAULT_PRICE_CENTS = 1990;

/** Preço do convite, em centavos (INVITE_PRICE_CENTS). O valor nunca vem do navegador. */
export function getInvitePriceCents(): number {
  const raw = process.env.INVITE_PRICE_CENTS?.trim();
  if (!raw) {
    return DEFAULT_PRICE_CENTS;
  }

  const price = Number(raw);
  if (!Number.isInteger(price) || price <= 0) {
    throw new Error('INVITE_PRICE_CENTS deve ser um número inteiro de centavos, maior que zero');
  }

  return price;
}

export type PaymentProvider = 'mercadopago' | 'pagbank';

/** Quem recebe os pagamentos novos. Com os dois configurados, vale o Mercado Pago, a menos que PAYMENT_PROVIDER diga outro. */
export function getPaymentProvider(): PaymentProvider {
  const chosen = process.env.PAYMENT_PROVIDER?.trim().toLowerCase();
  if (chosen === 'mercadopago' || chosen === 'pagbank') {
    return chosen;
  }

  return process.env.MERCADOPAGO_ACCESS_TOKEN?.trim() ? 'mercadopago' : 'pagbank';
}

/** Pix e cartão na janela do site, que só existe no PagBank. PAYMENT_MODAL=off volta a usar só a página dele. */
export function isDirectPaymentEnabled(): boolean {
  return getPaymentProvider() === 'pagbank' && process.env.PAYMENT_MODAL?.trim().toLowerCase() !== 'off';
}

/** Endereço do site (BASE_URL). Só endereços https podem ser informados a quem recebe o pagamento; em localhost ele não consegue nos chamar. */
export function getPublicUrl(path: string): string | undefined {
  const base = process.env.BASE_URL?.trim().replace(/\/+$/, '');
  return base?.startsWith('https://') ? `${base}${path}` : undefined;
}
