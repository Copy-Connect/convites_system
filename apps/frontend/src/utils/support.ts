const SUPPORT_NUMBER = '5521964496573';

export const SUPPORT_PHONE_LABEL = '(21) 96449-6573';
export const SUPPORT_EMAIL = 'suporte@conviplay.com.br';

export function buildSupportUrl(message = 'Olá! Preciso de ajuda com o ConviPlay.') {
  return `https://wa.me/${SUPPORT_NUMBER}?text=${encodeURIComponent(message)}`;
}
