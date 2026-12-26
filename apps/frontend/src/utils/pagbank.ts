// Endereço também liberado na política de segurança do servidor (security.ts).
const SDK_URL = 'https://assets.pagseguro.com.br/checkout-sdk-js/rc/dist/browser/pagseguro.min.js';
const MESSAGES: Record<string, string> = {
  INVALID_NUMBER: 'Confira o número do cartão',
  INVALID_SECURITY_CODE: 'Confira o código de segurança',
  INVALID_EXPIRATION_MONTH: 'Confira a validade do cartão',
  INVALID_EXPIRATION_YEAR: 'Confira a validade do cartão',
  INVALID_HOLDER: 'Confira o nome impresso no cartão',
};

export type Card = { holder: string; number: string; expMonth: string; expYear: string; securityCode: string };

type Sdk = {
  encryptCard(input: Card & { publicKey: string }): {
    encryptedCard: string | null;
    hasErrors: boolean;
    errors: Array<{ code: string }>;
  };
};

let loading: Promise<Sdk> | undefined;

/** Carrega o código do PagBank só quando alguém escolhe pagar com cartão. */
export function loadPagBank(): Promise<Sdk> {
  loading ??= new Promise<Sdk>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = SDK_URL;
    script.onload = () => resolve((window as unknown as { PagSeguro: Sdk }).PagSeguro);
    script.onerror = () => {
      loading = undefined;
      script.remove();
      reject(new Error('Não foi possível carregar o pagamento com cartão. Confira sua internet ou use o Pix.'));
    };
    document.head.append(script);
  });
  return loading;
}

/** O número do cartão é embaralhado aqui, no aparelho do cliente: nosso servidor só recebe o resultado. */
export async function encryptCard(publicKey: string, card: Card): Promise<string> {
  // O código do PagBank só confere o tamanho; aqui um número trocado é percebido antes de tentar cobrar.
  if (!isCardNumber(card.number)) {
    throw new Error(MESSAGES.INVALID_NUMBER);
  }

  const result = (await loadPagBank()).encryptCard({ ...card, publicKey });
  if (result.hasErrors || !result.encryptedCard) {
    throw new Error(MESSAGES[result.errors[0]?.code] ?? 'Confira os dados do cartão');
  }

  return result.encryptedCard;
}

/** Todo cartão termina com um dígito calculado a partir dos outros. */
function isCardNumber(value: string): boolean {
  const sum = [...value].reverse().reduce((total, digit, index) => {
    const amount = Number(digit) * (index % 2 ? 2 : 1);
    return total + (amount > 9 ? amount - 9 : amount);
  }, 0);
  return /^\d{13,19}$/.test(value) && sum % 10 === 0;
}
