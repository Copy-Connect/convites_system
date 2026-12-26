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

/** Pix e cartão na janela do site. PAYMENT_MODAL=off volta a usar só a página do PagBank. */
export function isDirectPaymentEnabled(): boolean {
  return process.env.PAYMENT_MODAL?.trim().toLowerCase() !== 'off';
}

/** Endereço do site (BASE_URL). Só endereços https podem ser informados ao PagBank; em localhost ele não consegue nos chamar. */
export function getPublicUrl(path: string): string | undefined {
  const base = process.env.BASE_URL?.trim().replace(/\/+$/, '');
  return base?.startsWith('https://') ? `${base}${path}` : undefined;
}
