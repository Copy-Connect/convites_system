import { ApiClient } from './ApiClient';

const api = new ApiClient();

export type Payment = {
  orderId: string;
  status: 'PENDING' | 'PAID' | 'FAILED';
  method: string;
  amountCents: number;
  /** Página de pagamento do PagBank. */
  checkoutUrl: string | null;
  /** O PagBank traz o cliente de volta ao site depois de pagar. */
  returnsToSite: boolean;
};

export const PaymentsService = {
  /** Abre a cobrança ou devolve a que já está aberta. O preço é definido pela API. */
  checkout(orderId: string) {
    return api.post<Payment>('/payments/checkout', { orderId });
  },
  async getStatusByOrder(orderId: string) {
    const { payment } = await api.get<{ payment: Payment | null }>('/payments/status', { order_id: orderId });
    return payment;
  },
};
