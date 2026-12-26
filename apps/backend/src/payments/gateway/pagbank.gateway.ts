import { BadGatewayException, BadRequestException, GatewayTimeoutException, Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';
import { getPublicUrl } from '../payment.config';
import { AttemptStatus, ChargeInput, ChargeResult, CheckoutInput, GatewayCheckout, PaidCharge } from '../payment.types';

const API_URLS: Record<string, string> = {
  sandbox: 'https://sandbox.api.pagseguro.com',
  production: 'https://api.pagseguro.com',
};
const PAYMENT_METHODS = ['CREDIT_CARD', 'DEBIT_CARD', 'PIX', 'BOLETO'];
const REQUEST_TIMEOUT_MS = 15_000;
// Folga para o boleto, que demora a compensar.
const CHECKOUT_DAYS = 7;
const CARD_KEY_HOURS = 6;
const DESCRIPTION = 'Convite digital de aniversário';

type PagBankCharge = {
  status?: string;
  amount?: { value?: number; currency?: string; summary?: { paid?: number; refunded?: number } };
  payment_method?: { type?: string };
  payment_response?: { code?: string };
  qr_code?: { text?: string };
};
type PagBankOrder = { id?: string; reference_id?: string; charges?: PagBankCharge[] };
type PagBankCheckout = { id?: string; links?: Array<{ rel?: string; href?: string }> };

class PagBankError extends Error {
  constructor(readonly status: number, details: string) {
    super(`PagBank respondeu ${status}: ${details}`);
  }
}

const UNKNOWN_RESULT =
  'O PagBank demorou para responder, e ainda não sabemos se o pagamento passou. Não pague de novo: esta página avisa quando houver resposta';

/** O PagBank respondeu que não fez a cobrança. Fora isso (queda, demora, erro interno), ela pode ter acontecido. */
function isRefusal(error: unknown): boolean {
  return error instanceof ServiceUnavailableException || (error instanceof PagBankError && error.status < 500 && error.status !== 409);
}

/** https://developer.pagbank.com.br/reference/criar-checkout */
@Injectable()
export class PagBankGateway {
  private readonly logger = new Logger(PagBankGateway.name);
  private cardKey?: { value: string; expiresAt: number };

  async createCheckout(input: CheckoutInput): Promise<GatewayCheckout> {
    const expiresAt = new Date(Date.now() + CHECKOUT_DAYS * 24 * 60 * 60 * 1000);

    try {
      return await this.postCheckout(input, expiresAt, PAYMENT_METHODS);
    } catch (error) {
      // O débito depende de liberação do PagBank para a conta: sem ela, segue com as outras formas.
      if (!(error instanceof PagBankError) || ![400, 403].includes(error.status)) {
        throw this.toHttpError(error);
      }
      this.logger.warn(`${error.message}. Tentando de novo sem cartão de débito.`);
    }

    try {
      return await this.postCheckout(
        input,
        expiresAt,
        PAYMENT_METHODS.filter((method) => method !== 'DEBIT_CARD'),
      );
    } catch (error) {
      throw this.toHttpError(error);
    }
  }

  /** https://developer.pagbank.com.br/reference/criar-pedido-com-qr-code-pix-v2 */
  createPix({ expiresAt, ...input }: ChargeInput & { expiresAt: Date }): Promise<ChargeResult> {
    return this.createCharge(input, {
      type: 'PIX',
      pix: { expiration_date: expiresAt.toISOString().replace(/\.\d{3}Z$/, 'Z') },
    });
  }

  /** Crédito à vista. https://developer.pagbank.com.br/reference/criar-pagar-pedido-com-cartao */
  chargeCard({ encryptedCard, ...input }: ChargeInput & { encryptedCard: string }): Promise<ChargeResult> {
    return this.createCharge(input, {
      type: 'CREDIT_CARD',
      installments: 1,
      capture: true,
      card: { encrypted: encryptedCard, store: false },
      holder: { name: input.payer.name, tax_id: input.payer.taxId },
    });
  }

  async getCardKey(): Promise<string> {
    if (this.cardKey && this.cardKey.expiresAt > Date.now()) {
      return this.cardKey.value;
    }

    try {
      // Na primeira vez a conta ainda não tem chave.
      const found = await this.request<{ public_key?: string }>('GET', '/public-keys/card').catch((error) => {
        if (error instanceof PagBankError && error.status === 404) {
          return this.request<{ public_key?: string }>('POST', '/public-keys', { type: 'card' });
        }
        throw error;
      });
      if (!found.public_key) {
        throw new Error('PagBank não devolveu a chave do cartão');
      }

      this.cardKey = { value: found.public_key, expiresAt: Date.now() + CARD_KEY_HOURS * 60 * 60 * 1000 };
      return found.public_key;
    } catch (error) {
      throw this.toHttpError(error);
    }
  }

  async deactivateCheckout(checkoutId: string): Promise<void> {
    try {
      await this.request('POST', `/checkouts/${encodeURIComponent(checkoutId)}/inactivate`);
    } catch (error) {
      this.logger.warn(`Não foi possível desativar um checkout antigo: ${(error as Error).message}`);
    }
  }

  /**
   * Procura um pagamento concluído em um checkout. A documentação diz que a consulta traz os
   * pagamentos associados, mas não em qual campo; por isso os códigos são buscados na resposta toda.
   */
  async findPaidCharge(checkoutId: string, minimumCents: number): Promise<PaidCharge | null> {
    const checkout = JSON.stringify(
      await this.request('GET', `/checkouts/${encodeURIComponent(checkoutId)}`),
    );
    const orderIds = new Set(checkout.match(/\bORDE_[A-Za-z0-9-]+/g));
    const chargeIds = new Set(checkout.match(/\bCHAR_[A-Za-z0-9-]+/g));

    for (const id of orderIds) {
      const order = await this.request<PagBankOrder>('GET', `/orders/${id}`);
      const paid = this.pickPaid(order.charges ?? [], minimumCents);
      if (paid) {
        return paid;
      }
    }

    for (const id of chargeIds) {
      const paid = this.pickPaid([await this.request<PagBankCharge>('GET', `/charges/${id}`)], minimumCents);
      if (paid) {
        return paid;
      }
    }

    return null;
  }

  /** Situação de um Pix ou cartão pago no site. */
  async checkOrder(pagBankOrderId: string, referenceId: string, minimumCents: number) {
    const order = await this.request<PagBankOrder>('GET', `/orders/${encodeURIComponent(pagBankOrderId)}`);
    const charges = order.reference_id === referenceId ? (order.charges ?? []) : [];
    return {
      paid: this.pickPaid(charges, minimumCents),
      declined: charges.length > 0 && charges.every(({ status }) => status === 'DECLINED' || status === 'CANCELED'),
    };
  }

  /** Confirma no PagBank o pedido citado em uma notificação. */
  async findPaidOrder(
    pagBankOrderId: string,
    referenceId: string,
    minimumCents: number,
  ): Promise<PaidCharge | null> {
    const order = await this.request<PagBankOrder>('GET', `/orders/${encodeURIComponent(pagBankOrderId)}`);

    return order.reference_id === referenceId ? this.pickPaid(order.charges ?? [], minimumCents) : null;
  }

  private async createCharge(
    { attemptId, orderId, amountCents, payer }: ChargeInput,
    paymentMethod: Record<string, unknown>,
  ): Promise<ChargeResult> {
    const notifyUrl = getPublicUrl('/api/payments/pagbank/notify');
    const body = {
      reference_id: orderId,
      customer: { name: payer.name, email: payer.email, tax_id: payer.taxId },
      items: [{ reference_id: 'convite-digital', name: DESCRIPTION, quantity: 1, unit_amount: amountCents }],
      charges: [
        {
          reference_id: attemptId,
          description: DESCRIPTION,
          amount: { value: amountCents, currency: 'BRL' },
          payment_method: paymentMethod,
        },
      ],
      ...(notifyUrl && { notification_urls: [notifyUrl] }),
    };
    const send = () => this.request<PagBankOrder>('POST', '/orders', body, attemptId);

    let order: PagBankOrder;
    try {
      // Sem resposta, reenvia com a mesma chave: o PagBank devolve a cobrança já feita em vez de fazer outra.
      order = await send().catch((error) => {
        if (isRefusal(error)) {
          throw error;
        }
        return send();
      });
    } catch (error) {
      throw this.toChargeError(error);
    }

    const charge = order.charges?.[0];
    if (!order.id || !charge) {
      throw new GatewayTimeoutException(UNKNOWN_RESULT);
    }

    return {
      id: order.id,
      status:
        charge.status === 'PAID'
          ? AttemptStatus.PAID
          : ['DECLINED', 'CANCELED'].includes(charge.status ?? '')
            ? AttemptStatus.DECLINED
            : AttemptStatus.PENDING,
      pixCode: charge.qr_code?.text,
      code: charge.payment_response?.code,
    };
  }

  private toChargeError(error: unknown) {
    if (!isRefusal(error)) {
      this.logger.error(`Cobrança sem resposta: ${(error as Error).message}`);
      return new GatewayTimeoutException(UNKNOWN_RESULT);
    }
    if (error instanceof PagBankError && error.status === 400) {
      this.logger.warn(error.message);
      if (error.message.includes('customer.email')) {
        return new BadRequestException({
          statusCode: 400,
          code: 'PAYER_EMAIL_REFUSED',
          message: 'O PagBank não aceitou este e-mail. Informe outro para receber o recibo. Ele não pode ser o de quem recebe o pagamento',
        });
      }
      return new BadRequestException('O PagBank não aceitou os dados. Confira o nome, o CPF e o cartão');
    }

    return this.toHttpError(error);
  }

  private pickPaid(charges: PagBankCharge[], minimumCents: number): PaidCharge | null {
    for (const { status, amount, payment_method: method } of charges) {
      const paidCents = (amount?.summary?.paid ?? amount?.value ?? 0) - (amount?.summary?.refunded ?? 0);
      if (status === 'PAID' && (amount?.currency ?? 'BRL') === 'BRL' && paidCents >= minimumCents) {
        return { method: method?.type ?? 'CHECKOUT', amountCents: paidCents };
      }
    }

    return null;
  }

  private async postCheckout(
    { orderId, amountCents }: CheckoutInput,
    expiresAt: Date,
    methods: string[],
  ): Promise<GatewayCheckout> {
    const notifyUrl = getPublicUrl('/api/payments/pagbank/notify');
    const returnUrl = getPublicUrl(`/checkout/${orderId}`);

    const checkout = await this.request<PagBankCheckout>('POST', '/checkouts', {
      reference_id: orderId,
      expiration_date: expiresAt.toISOString().replace(/\.\d{3}Z$/, '+00:00'),
      items: [
        {
          reference_id: 'convite-digital',
          name: DESCRIPTION,
          quantity: 1,
          unit_amount: amountCents,
        },
      ],
      payment_methods: methods.map((type) => ({ type })),
      // Só à vista.
      payment_methods_configs: [
        { type: 'CREDIT_CARD', config_options: [{ option: 'INSTALLMENTS_LIMIT', value: '1' }] },
      ],
      ...(returnUrl && { redirect_url: returnUrl, return_url: returnUrl }),
      ...(notifyUrl && { notification_urls: [notifyUrl], payment_notification_urls: [notifyUrl] }),
    });

    const url = checkout.links?.find((link) => link.rel === 'PAY')?.href;
    if (!checkout.id || !url) {
      throw new Error('PagBank não devolveu o link de pagamento');
    }

    return { id: checkout.id, url, expiresAt };
  }

  private async request<T = unknown>(method: 'GET' | 'POST', path: string, body?: unknown, idempotencyKey?: string): Promise<T> {
    const token = process.env.PAGBANK_TOKEN?.trim();
    const baseUrl = process.env.PAGBANK_API_URL?.trim() || API_URLS[process.env.PAGBANK_ENV?.trim() || 'sandbox'];

    if (!token || !baseUrl) {
      this.logger.error('Preencha PAGBANK_TOKEN e PAGBANK_ENV (sandbox ou production) nas variáveis de ambiente');
      throw new ServiceUnavailableException('O pagamento ainda não foi configurado neste site.');
    }

    const response = await fetch(`${baseUrl}${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
        ...(idempotencyKey && { 'x-idempotency-key': idempotencyKey }),
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    const text = await response.text();

    if (!response.ok) {
      throw new PagBankError(response.status, text.slice(0, 500));
    }

    return (text ? JSON.parse(text) : {}) as T;
  }

  private toHttpError(error: unknown) {
    if (error instanceof ServiceUnavailableException) {
      return error;
    }

    this.logger.error((error as Error).message);
    return new BadGatewayException('O PagBank não abriu o pagamento agora. Tente de novo em instantes.');
  }
}
