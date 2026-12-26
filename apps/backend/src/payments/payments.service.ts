import { ConflictException, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { Payment, Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { MercadoPagoGateway } from './gateway/mercadopago.gateway';
import { PagBankGateway } from './gateway/pagbank.gateway';
import { getInvitePriceCents, getPaymentProvider, getPublicUrl } from './payment.config';
import { AttemptStatus, PaidCharge, PaymentStatus } from './payment.types';

// A tela consulta a cada poucos segundos; quem recebe o pagamento limita a quantidade de chamadas.
const SYNC_INTERVAL_MS = 4_000;
// Não entrega ao cliente uma página prestes a vencer.
const EXPIRY_MARGIN_MS = 60 * 60 * 1000;
const UNKNOWN_HOLD_MS = 30 * 60 * 1000;
// Um Pix pago no último instante ainda pode levar um pouco para aparecer.
const PIX_GRACE_MS = 60 * 60 * 1000;

@Injectable()
export class PaymentsService {
  private readonly logger = new Logger(PaymentsService.name);
  private readonly lastSync = new Map<string, number>();
  private readonly openCheckouts = new Map<string, Promise<Payment>>();

  constructor(
    private readonly prisma: PrismaService,
    private readonly gateway: PagBankGateway,
    private readonly mercadoPago: MercadoPagoGateway,
  ) {}

  async checkout(userId: string, orderId: string) {
    const order = await this.prisma.order.findFirst({
      where: { id: orderId, userId },
      include: { payment: true },
    });

    if (!order) {
      throw new NotFoundException('Pedido não encontrado');
    }
    if (order.status === 'CANCELED') {
      throw new ConflictException('Este convite foi cancelado');
    }

    // Dois cliques seguidos não podem abrir duas cobranças.
    let pending = this.openCheckouts.get(orderId);
    if (!pending) {
      pending = this.openCheckout(orderId, order.payment).finally(() => this.openCheckouts.delete(orderId));
      this.openCheckouts.set(orderId, pending);
    }

    return this.serialize(await pending);
  }

  async getStatus(userId: string, orderId: string, force = false) {
    const payment = await this.prisma.payment.findFirst({ where: { orderId, order: { userId } } });

    if (!payment) {
      return null;
    }

    const recent = !force && Date.now() - (this.lastSync.get(payment.id) ?? 0) < SYNC_INTERVAL_MS;
    return this.serialize(recent ? payment : await this.sync(payment));
  }

  /**
   * Qualquer um pode chamar este endereço, então o aviso só diz o que conferir:
   * a situação e o valor vêm sempre da API do PagBank.
   */
  async handleWebhook(payload: unknown) {
    const { id, reference_id: referenceId } = (payload ?? {}) as { id?: unknown; reference_id?: unknown };

    if (typeof id !== 'string') {
      return { ok: true };
    }

    if (/^CHEC_[A-Za-z0-9-]+$/.test(id)) {
      const payment = await this.prisma.payment.findUnique({ where: { transactionId: id } });
      if (payment) {
        await this.sync(payment);
      }
      return { ok: true };
    }

    if (/^ORDE_[A-Za-z0-9-]+$/.test(id) && typeof referenceId === 'string') {
      const payment = await this.prisma.payment.findUnique({ where: { orderId: referenceId } });
      const attempt = await this.prisma.paymentAttempt.findUnique({ where: { gatewayId: id } });
      const settled = attempt ? attempt.status === AttemptStatus.PAID : payment?.status === PaymentStatus.PAID;
      if (payment && !settled) {
        // Se a consulta falhar, o erro faz o PagBank saber que o aviso não foi processado.
        const paid = await this.gateway.findPaidOrder(id, referenceId, attempt?.amountCents ?? payment.amountCents);
        if (paid) {
          await this.settle(payment, paid, attempt?.id);
        }
      }
    }

    return { ok: true };
  }

  /** Como no PagBank, o aviso só diz qual pagamento conferir. */
  async handleMercadoPagoWebhook(payload: unknown, query: Record<string, unknown>) {
    const { type, data } = (payload ?? {}) as { type?: unknown; data?: { id?: unknown } };
    const id = String(data?.id ?? query['data.id'] ?? '');

    if ((type ?? query.type) !== 'payment' || !/^\d{1,20}$/.test(id)) {
      return { ok: true };
    }

    // Se a consulta falhar, o erro faz o Mercado Pago mandar o aviso de novo.
    const found = await this.mercadoPago.getPayment(id);
    const payment = found?.external_reference
      ? await this.prisma.payment.findUnique({ where: { orderId: found.external_reference } })
      : null;
    const paid = found && payment && this.mercadoPago.pickPaid(found, payment.orderId, payment.amountCents);
    if (!paid) {
      return { ok: true };
    }

    if (payment.status !== PaymentStatus.PAID) {
      await this.markPaid(payment, paid);
    } else if (payment.transactionId !== paid.id) {
      this.logger.error(`Convite ${payment.orderId} pago duas vezes: devolva o pagamento ${id} no painel do Mercado Pago`);
    }

    return { ok: true };
  }

  private async openCheckout(orderId: string, current: Payment | null): Promise<Payment> {
    const amountCents = getInvitePriceCents();
    const provider = getPaymentProvider() === 'mercadopago' ? this.mercadoPago : this.gateway;

    if (current) {
      const synced = await this.sync(current);
      const owner = this.mercadoPago.owns(synced.transactionId) ? this.mercadoPago : this.gateway;
      const usable =
        synced.checkoutUrl &&
        owner === provider &&
        synced.amountCents === amountCents &&
        (synced.expiresAt?.getTime() ?? 0) > Date.now() + EXPIRY_MARGIN_MS;

      if (synced.status === PaymentStatus.PAID || usable) {
        return synced;
      }
      if (synced.checkoutUrl) {
        await owner.deactivateCheckout(synced.transactionId);
      }
    }

    const { id, url, expiresAt } = await provider.createCheckout({ orderId, amountCents });
    const data = {
      method: 'CHECKOUT',
      status: PaymentStatus.PENDING,
      transactionId: id,
      checkoutUrl: url,
      expiresAt,
      amountCents,
    };

    return this.prisma.payment.upsert({
      where: { orderId },
      create: { orderId, ...data },
      update: data,
    });
  }

  private async sync(payment: Payment): Promise<Payment> {
    if (payment.status === PaymentStatus.PAID) {
      return payment;
    }

    this.lastSync.set(payment.id, Date.now());

    const searches = [
      () => this.findPaidAttempt(payment.orderId),
      () => this.findPaidCheckout(payment),
    ];

    // Uma de cada vez e em separado: a queda de um serviço não esconde o que foi pago no outro.
    for (const search of searches) {
      try {
        const paid = await search();
        if (paid) {
          return await this.markPaid(payment, paid);
        }
      } catch (error) {
        this.logger.warn(`Consulta do pagamento falhou: ${(error as Error).message}`);
      }
    }

    return payment;
  }

  private async findPaidCheckout({ orderId, checkoutUrl, transactionId, amountCents }: Payment): Promise<PaidCharge | null> {
    if (!checkoutUrl) {
      return null;
    }

    return this.mercadoPago.owns(transactionId)
      ? this.mercadoPago.findPaid(orderId, amountCents)
      : this.gateway.findPaidCharge(transactionId, amountCents);
  }

  private async findPaidAttempt(orderId: string): Promise<PaidCharge | null> {
    const attempts = await this.prisma.paymentAttempt.findMany({
      where: {
        orderId,
        gatewayId: { not: null },
        status: { in: [AttemptStatus.PENDING, AttemptStatus.PAID] },
        OR: [{ expiresAt: null }, { expiresAt: { gt: new Date(Date.now() - PIX_GRACE_MS) } }],
      },
    });

    for (const { id, gatewayId, amountCents } of attempts) {
      const { paid, declined } = await this.gateway.checkOrder(gatewayId!, orderId, amountCents);
      if (paid || declined) {
        await this.prisma.paymentAttempt.update({
          where: { id },
          data: { status: paid ? AttemptStatus.PAID : AttemptStatus.DECLINED },
        });
      }
      if (paid) {
        return paid;
      }
    }

    return null;
  }

  private async settle(payment: Payment, paid: PaidCharge, attemptId?: string) {
    if (attemptId) {
      // A consulta da tela pode ter registrado este mesmo pagamento agora há pouco.
      const { count } = await this.prisma.paymentAttempt.updateMany({
        where: { id: attemptId, status: { not: AttemptStatus.PAID } },
        data: { status: AttemptStatus.PAID },
      });
      if (!count) {
        return;
      }
      if (payment.status === PaymentStatus.PAID) {
        this.logger.error(`Convite ${payment.orderId} pago duas vezes: devolva o segundo valor no painel do PagBank`);
        return;
      }
    }

    await this.markPaid(payment, paid);
  }

  private async markPaid(payment: Payment, { id, method, amountCents }: PaidCharge): Promise<Payment> {
    const [updated] = await this.prisma.$transaction([
      this.prisma.payment.update({
        where: { id: payment.id },
        data: { status: PaymentStatus.PAID, method, amountCents, ...(id && { transactionId: id }) },
      }),
      this.prisma.order.update({ where: { id: payment.orderId }, data: { amountCents } }),
      // Um convite já gerado continua gerado.
      this.prisma.order.updateMany({
        where: { id: payment.orderId, status: 'PENDING' },
        data: { status: PaymentStatus.PAID },
      }),
    ]);
    this.lastSync.delete(payment.id);

    return updated;
  }

  private async serialize({ orderId, status, method, amountCents, checkoutUrl }: Payment) {
    const pending = { orderId, status: AttemptStatus.PENDING };
    const [pix, card] =
      status === PaymentStatus.PAID
        ? []
        : await Promise.all([
            this.prisma.paymentAttempt.findFirst({
              where: { ...pending, method: 'PIX', pixCode: { not: '' }, expiresAt: { gt: new Date() } },
              orderBy: { createdAt: 'desc' },
            }),
            this.prisma.paymentAttempt.findFirst({ where: cardInReview(orderId) }),
          ]);

    return {
      orderId,
      status,
      method,
      amountCents,
      checkoutUrl: status === PaymentStatus.PAID ? null : checkoutUrl || null,
      pix: pix ? { code: pix.pixCode, expiresAt: pix.expiresAt } : null,
      cardInReview: Boolean(card),
      returnsToSite: getPublicUrl('') !== undefined,
    };
  }
}

/** Cartão esperando resposta. Um que nem chegou ao PagBank só trava novas tentativas por um tempo. */
export function cardInReview(orderId: string): Prisma.PaymentAttemptWhereInput {
  return {
    orderId,
    method: 'CREDIT_CARD',
    status: AttemptStatus.PENDING,
    OR: [{ gatewayId: { not: null } }, { createdAt: { gt: new Date(Date.now() - UNKNOWN_HOLD_MS) } }],
  };
}
