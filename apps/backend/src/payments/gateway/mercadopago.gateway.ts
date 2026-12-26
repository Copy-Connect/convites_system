import { BadGatewayException, Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';
import { getPublicUrl } from '../payment.config';
import { CheckoutInput, GatewayCheckout, PaidCharge } from '../payment.types';

const API_URL = 'https://api.mercadopago.com';
const REQUEST_TIMEOUT_MS = 15_000;
// Folga para o boleto, que demora a compensar.
const CHECKOUT_DAYS = 7;
const DESCRIPTION = 'Convite digital de aniversário';
// Diferencia, no banco, as cobranças daqui das do PagBank.
const CHECKOUT_PREFIX = 'MPREF_';
const PAYMENT_PREFIX = 'MPAY_';
const METHODS: Record<string, string> = {
  credit_card: 'CREDIT_CARD',
  debit_card: 'DEBIT_CARD',
  ticket: 'BOLETO',
  bank_transfer: 'PIX',
};

type MercadoPagoPayment = {
  id?: number | string;
  status?: string;
  external_reference?: string | null;
  currency_id?: string;
  transaction_amount?: number;
  transaction_amount_refunded?: number;
  payment_type_id?: string;
};

class MercadoPagoError extends Error {
  constructor(readonly status: number, details: string) {
    super(`Mercado Pago respondeu ${status}: ${details}`);
  }
}

/** Checkout Pro: o cliente paga na página do Mercado Pago e volta. */
@Injectable()
export class MercadoPagoGateway {
  private readonly logger = new Logger(MercadoPagoGateway.name);

  owns(transactionId: string): boolean {
    return transactionId.startsWith(CHECKOUT_PREFIX);
  }

  async createCheckout({ orderId, amountCents }: CheckoutInput): Promise<GatewayCheckout> {
    const expiresAt = new Date(Date.now() + CHECKOUT_DAYS * 24 * 60 * 60 * 1000);
    const notifyUrl = getPublicUrl('/api/payments/mercadopago/notify');
    const returnUrl = getPublicUrl(`/checkout/${orderId}`);

    try {
      const preference = await this.request<{ id?: string; init_point?: string }>('POST', '/checkout/preferences', {
        items: [
          { id: 'convite-digital', title: DESCRIPTION, quantity: 1, currency_id: 'BRL', unit_price: amountCents / 100 },
        ],
        external_reference: orderId,
        statement_descriptor: 'CONVIPLAY',
        payment_methods: { installments: 1 }, // só à vista
        expires: true,
        expiration_date_to: toDate(expiresAt),
        ...(returnUrl && {
          back_urls: { success: returnUrl, pending: returnUrl, failure: returnUrl },
          auto_return: 'approved',
        }),
        ...(notifyUrl && { notification_url: notifyUrl }),
      });
      if (!preference.id || !preference.init_point) {
        throw new Error('Mercado Pago não devolveu o link de pagamento');
      }

      return { id: `${CHECKOUT_PREFIX}${preference.id}`, url: preference.init_point, expiresAt };
    } catch (error) {
      if (error instanceof ServiceUnavailableException) {
        throw error;
      }
      this.logger.error((error as Error).message);
      throw new BadGatewayException('O Mercado Pago não abriu o pagamento agora. Tente de novo em instantes.');
    }
  }

  async deactivateCheckout(checkoutId: string): Promise<void> {
    try {
      const id = encodeURIComponent(checkoutId.slice(CHECKOUT_PREFIX.length));
      await this.request('PUT', `/checkout/preferences/${id}`, { expires: true, expiration_date_to: toDate(new Date()) });
    } catch (error) {
      this.logger.warn(`Não foi possível desativar uma cobrança antiga: ${(error as Error).message}`);
    }
  }

  /** Procura pelo pedido, e não pela página: acha também um Pix gerado em uma página que já venceu. */
  async findPaid(orderId: string, minimumCents: number): Promise<PaidCharge | null> {
    const query = new URLSearchParams({ external_reference: orderId, sort: 'date_created', criteria: 'desc' });
    const { results } = await this.request<{ results?: MercadoPagoPayment[] }>('GET', `/v1/payments/search?${query}`);

    for (const payment of results ?? []) {
      const paid = this.pickPaid(payment, orderId, minimumCents);
      if (paid) {
        return paid;
      }
    }

    return null;
  }

  /** Pagamento citado em um aviso; nulo quando ele não existe nesta conta. */
  async getPayment(id: string): Promise<MercadoPagoPayment | null> {
    try {
      return await this.request<MercadoPagoPayment>('GET', `/v1/payments/${encodeURIComponent(id)}`);
    } catch (error) {
      if (error instanceof MercadoPagoError && error.status === 404) {
        return null;
      }
      throw error;
    }
  }

  pickPaid(payment: MercadoPagoPayment, orderId: string, minimumCents: number): PaidCharge | null {
    if (payment.status !== 'approved' || payment.external_reference !== orderId || payment.currency_id !== 'BRL' || !payment.id) {
      return null;
    }

    // Reais com centavos viram inteiro sem sobra de arredondamento.
    const amountCents = toCents(payment.transaction_amount) - toCents(payment.transaction_amount_refunded);
    if (amountCents < minimumCents) {
      this.logger.error(`O pagamento ${payment.id} é menor que o preço do convite ${orderId}: confira no painel do Mercado Pago`);
      return null;
    }

    return {
      id: `${PAYMENT_PREFIX}${payment.id}`,
      method: METHODS[payment.payment_type_id ?? ''] ?? 'MERCADO_PAGO',
      amountCents,
    };
  }

  private async request<T = unknown>(method: 'GET' | 'POST' | 'PUT', path: string, body?: unknown): Promise<T> {
    const token = process.env.MERCADOPAGO_ACCESS_TOKEN?.trim();
    if (!token) {
      this.logger.error('Preencha MERCADOPAGO_ACCESS_TOKEN nas variáveis de ambiente');
      throw new ServiceUnavailableException('O pagamento ainda não foi configurado neste site.');
    }

    const response = await fetch(`${process.env.MERCADOPAGO_API_URL?.trim() || API_URL}${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    const text = await response.text();

    if (!response.ok) {
      throw new MercadoPagoError(response.status, text.slice(0, 500));
    }

    return (text ? JSON.parse(text) : {}) as T;
  }
}

function toCents(amount?: number): number {
  return Math.round((amount ?? 0) * 100);
}

function toDate(date: Date): string {
  return date.toISOString().replace('Z', '+00:00');
}
