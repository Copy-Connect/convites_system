import { ApiClient } from './ApiClient';

const api = new ApiClient();

export type Payment = {
  orderId: string;
  status: 'PENDING' | 'PAID' | 'FAILED';
  method: string;
  amountCents: number;
  /** Página de pagamento, fora do site. */
  checkoutUrl: string | null;
  /** Quem recebe traz o cliente de volta ao site depois de pagar. */
  returnsToSite: boolean;
  /** Código Pix aberto, que ainda pode ser pago. */
  pix: { code: string; expiresAt: string } | null;
  cardInReview: boolean;
};

/** Quem recebe os pagamentos novos. */
export type PaymentProvider = 'mercadopago' | 'pagbank';

export type Payer = { name: string; taxId: string; email?: string };

export const PaymentsService = {
  /** Abre a cobrança ou devolve a que já está aberta. O preço é definido pela API. */
  checkout(orderId: string) {
    return api.post<Payment>('/payments/checkout', { orderId });
  },
  async getStatusByOrder(orderId: string) {
    return (await this.getStatus(orderId)).payment;
  },
  /** direct: o site aceita Pix e cartão sem abrir outra página. */
  getStatus(orderId: string) {
    return api.get<{ payment: Payment | null; direct: boolean; provider: PaymentProvider }>('/payments/status', { order_id: orderId });
  },
  async getCardKey() {
    return (await api.get<{ publicKey: string }>('/payments/card-key')).publicKey;
  },
  async payWithPix(orderId: string, payer: Payer) {
    return (await api.post<{ payment: Payment }>('/payments/pix', { orderId, ...payer })).payment;
  },
  async payWithCard(orderId: string, payer: Payer, encryptedCard: string) {
    return (await api.post<{ payment: Payment }>('/payments/card', { orderId, ...payer, encryptedCard })).payment;
  },
};
