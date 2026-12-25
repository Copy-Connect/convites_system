const STORES: Array<[RegExp, string]> = [
  [/(^|\.)(amazon\.[a-z.]+|amzn\.to|a\.co)$/, 'na Amazon'],
  [/(^|\.)mercadoli[vb]re\.com(\.[a-z]{2})?$/, 'no Mercado Livre'],
  [/(^|\.)(magazineluiza\.com\.br|magalu\.com|magazinevoce\.com\.br)$/, 'no Magalu'],
  [/(^|\.)shopee\.com\.br$/, 'na Shopee'],
  [/(^|\.)rihappy\.com\.br$/, 'na Ri Happy'],
];

/** "na Amazon", "no Mercado Livre"; em lojas desconhecidas mostra o endereço. */
export function getStoreLabel(url: string) {
  try {
    const host = new URL(url).hostname.toLowerCase();
    return STORES.find(([pattern]) => pattern.test(host))?.[1] ?? `em ${host.replace(/^www\./, '')}`;
  } catch {
    return 'na loja';
  }
}

/**
 * Aproveita o que a pessoa colou: os apps das lojas copiam um texto com o link no meio,
 * e muita gente digita sem https. Devolve null quando não há um link utilizável.
 */
export function cleanUrl(value: string): string | null {
  const text = value.trim();
  if (!text) {
    return '';
  }

  const found = text.match(/https?:\/\/\S+/i)?.[0] ?? (/^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(text) ? `https://${text}` : '');
  try {
    return new URL(found).href;
  } catch {
    return null;
  }
}
