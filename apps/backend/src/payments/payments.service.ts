import { ConflictException, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { Payment } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { PagBankGateway } from './gateway/pagbank.gateway';
import { getInvitePriceCents, getPublicUrl } from './payment.config';
import { PaidCharge, PaymentStatus } from './payment.types';

// A tela consulta a cada poucos segundos; o PagBank limita a quantidade de chamadas.
const SYNC_INTERVAL_MS = 4_000;
// Não entrega ao cliente uma página prestes a vencer.
const EXPIRY_MARGIN_MS = 60 * 60 * 1000;

@Injectable()
export class PaymentsService {
  private readonly logger = new Logger(PaymentsService.name);
  private readonly lastSync = new Map<string, number>();
  private readonly openCheckouts = new Map<string, Promise<Payment>>();

  constructor(
    private readonly prisma: PrismaService,
    private readonly gateway: PagBankGateway,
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

  async getStatus(userId: string, orderId: string) {
    const payment = await this.prisma.payment.findFirst({ where: { orderId, order: { userId } } });

    if (!payment) {
      return null;
    }

    const recent = Date.now() - (this.lastSync.get(payment.id) ?? 0) < SYNC_INTERVAL_MS;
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
      if (payment && payment.status !== PaymentStatus.PAID) {
        // Se a consulta falhar, o erro faz o PagBank saber que o aviso não foi processado.
        const paid = await this.gateway.findPaidOrder(id, referenceId, payment.amountCents);
        if (paid) {
          await this.markPaid(payment, paid);
        }
      }
    }

    return { ok: true };
  }

  private async openCheckout(orderId: string, current: Payment | null): Promise<Payment> {
    const amountCents = getInvitePriceCents();

    if (current) {
      const synced = await this.sync(current);
      const usable =
        synced.checkoutUrl &&
        synced.amountCents === amountCents &&
        (synced.expiresAt?.getTime() ?? 0) > Date.now() + EXPIRY_MARGIN_MS;

      if (synced.status === PaymentStatus.PAID || usable) {
        return synced;
      }
      if (synced.checkoutUrl) {
        await this.gateway.deactivateCheckout(synced.transactionId);
      }
    }

    const { id, url, expiresAt } = await this.gateway.createCheckout({ orderId, amountCents });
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
    if (payment.status === PaymentStatus.PAID || !payment.checkoutUrl) {
      return payment;
    }

    this.lastSync.set(payment.id, Date.now());

    try {
      const paid = await this.gateway.findPaidCharge(payment.transactionId, payment.amountCents);
      return paid ? await this.markPaid(payment, paid) : payment;
    } catch (error) {
      this.logger.warn(`Consulta ao PagBank falhou: ${(error as Error).message}`);
      return payment;
    }
  }

  private async markPaid(payment: Payment, { method, amountCents }: PaidCharge): Promise<Payment> {
    const [updated] = await this.prisma.$transaction([
      this.prisma.payment.update({
        where: { id: payment.id },
        data: { status: PaymentStatus.PAID, method, amountCents },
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

  private serialize({ orderId, status, method, amountCents, checkoutUrl }: Payment) {
    return {
      orderId,
      status,
      method,
      amountCents,
      checkoutUrl: status === PaymentStatus.PAID ? null : checkoutUrl || null,
      returnsToSite: getPublicUrl('BASE_URL', '') !== undefined,
    };
  }
}
