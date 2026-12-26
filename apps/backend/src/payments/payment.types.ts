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

/** Cobrança já paga, confirmada pela API de quem recebeu. */
export type PaidCharge = {
  /** Código do pagamento, quando ele permite reconhecer um segundo pagamento do mesmo convite. */
  id?: string;
  method: string;
  amountCents: number;
};

export enum AttemptStatus {
  PENDING = 'PENDING',
  PAID = 'PAID',
  DECLINED = 'DECLINED',
}

export type ChargeInput = {
  /** Também impede cobrança repetida quando o mesmo pedido é reenviado ao PagBank. */
  attemptId: string;
  orderId: string;
  amountCents: number;
  payer: { name: string; email: string; taxId: string };
};

export type ChargeResult = {
  id: string;
  status: AttemptStatus;
  pixCode?: string;
  /** Motivo da recusa, no código do PagBank. */
  code?: string;
};
