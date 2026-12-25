export enum PaymentStatus {
  PENDING = 'PENDING',
  PAID = 'PAID',
  FAILED = 'FAILED',
}

export type CheckoutInput = {
  orderId: string;
  amountCents: number;
};

export type GatewayCheckout = {
  id: string;
  url: string;
  expiresAt: Date;
};

/** Cobrança já paga, confirmada pela API do PagBank. */
export type PaidCharge = {
  method: string;
  amountCents: number;
};
