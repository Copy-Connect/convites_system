import { BadRequestException, ConflictException, HttpException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PagBankGateway } from './gateway/pagbank.gateway';
import { parsePayer, parsePayerEmail } from './payer';
import { getInvitePriceCents, isDirectPaymentEnabled } from './payment.config';
import { AttemptStatus, ChargeResult, PaymentStatus } from './payment.types';
import { cardInReview, PaymentsService } from './payments.service';

const MINUTE = 60_000;
// Curto porque o PagBank não cancela um Pix aberto: menos tempo para alguém pagar duas vezes.
const PIX_MINUTES = 30;
const PIX_MARGIN_MS = 5 * MINUTE;
// Freia quem usa o site para testar cartões roubados.
const MAX_CARD_ATTEMPTS_PER_DAY = 10;

type PixInput = { orderId: string; name?: unknown; taxId?: unknown; email?: unknown };
type CardInput = PixInput & { encryptedCard?: unknown };

/** Pix e cartão de crédito pagos na janela do próprio site. */
@Injectable()
export class DirectPaymentsService {
  private readonly running = new Set<string>();

  constructor(
    private readonly prisma: PrismaService,
    private readonly gateway: PagBankGateway,
    private readonly payments: PaymentsService,
  ) {}

  getCardKey() {
    return this.gateway.getCardKey();
  }

  payWithPix(userId: string, { orderId, name, taxId, email: receiptEmail }: PixInput) {
    return this.once(orderId, async () => {
      const email = parsePayerEmail(receiptEmail, await this.requirePayable(userId, orderId));
      const amountCents = getInvitePriceCents();
      const open = await this.prisma.paymentAttempt.findFirst({
        where: {
          orderId,
          amountCents,
          method: 'PIX',
          status: AttemptStatus.PENDING,
          expiresAt: { gt: new Date(Date.now() + PIX_MARGIN_MS) },
        },
      });

      if (!open) {
        const payer = { ...parsePayer(name, taxId), email };
        const expiresAt = new Date(Date.now() + PIX_MINUTES * MINUTE);
        const { id } = await this.createAttempt(orderId, 'PIX', amountCents, expiresAt);
        const result = await this.charge(id, () => this.gateway.createPix({ attemptId: id, orderId, amountCents, payer, expiresAt }));
        if (result.status !== AttemptStatus.PENDING || !result.pixCode) {
          throw new BadRequestException('O PagBank não gerou o Pix. Confira os dados ou escolha outra forma de pagamento');
        }
      }

      return this.payments.getStatus(userId, orderId);
    });
  }

  payWithCard(userId: string, { orderId, name, taxId, email: receiptEmail, encryptedCard }: CardInput) {
    return this.once(orderId, async () => {
      if (typeof encryptedCard !== 'string' || !/^[A-Za-z0-9+/=]{100,2000}$/.test(encryptedCard)) {
        throw new BadRequestException('Confira os dados do cartão');
      }

      const payer = parsePayer(name, taxId);
      const email = parsePayerEmail(receiptEmail, await this.requirePayable(userId, orderId));
      await this.checkCardAttempts(userId, orderId);

      const amountCents = getInvitePriceCents();
      const { id } = await this.createAttempt(orderId, 'CREDIT_CARD', amountCents);
      const result = await this.charge(id, () =>
        this.gateway.chargeCard({ attemptId: id, orderId, amountCents, payer: { ...payer, email }, encryptedCard }),
      );
      if (result.status === AttemptStatus.DECLINED) {
        throw new HttpException(
          { statusCode: HttpStatus.PAYMENT_REQUIRED, message: explainDecline(result.code) },
          HttpStatus.PAYMENT_REQUIRED,
        );
      }

      // Aprovado ou em análise: a situação e o valor são conferidos no PagBank.
      return this.payments.getStatus(userId, orderId, true);
    });
  }

  /** Dois cliques seguidos não podem gerar duas cobranças. */
  private async once<T>(orderId: string, action: () => Promise<T>): Promise<T> {
    if (!isDirectPaymentEnabled()) {
      throw new BadRequestException('Use a página do PagBank para pagar');
    }
    if (this.running.has(orderId)) {
      throw new ConflictException('Já estamos processando este pagamento. Aguarde um instante');
    }

    this.running.add(orderId);
    try {
      return await action();
    } finally {
      this.running.delete(orderId);
    }
  }

  private async requirePayable(userId: string, orderId: string): Promise<string> {
    const order = await this.prisma.order.findFirst({
      where: { id: orderId, userId },
      select: { status: true, user: { select: { email: true } } },
    });

    if (!order) {
      throw new NotFoundException('Pedido não encontrado');
    }
    if (order.status === 'CANCELED') {
      throw new ConflictException('Este convite foi cancelado');
    }
    // Um Pix ou boleto pode ter sido pago agora há pouco.
    if ((await this.payments.getStatus(userId, orderId, true))?.status === PaymentStatus.PAID) {
      throw new ConflictException('Este convite já está pago');
    }

    return order.user.email;
  }

  private async checkCardAttempts(userId: string, orderId: string) {
    if (await this.prisma.paymentAttempt.count({ where: cardInReview(orderId) })) {
      throw new ConflictException('O pagamento anterior ainda está em análise. Aguarde a resposta antes de tentar de novo');
    }

    const today = await this.prisma.paymentAttempt.count({
      where: { method: 'CREDIT_CARD', order: { userId }, createdAt: { gt: new Date(Date.now() - 24 * 60 * MINUTE) } },
    });
    if (today >= MAX_CARD_ATTEMPTS_PER_DAY) {
      throw new HttpException('Muitas tentativas com cartão hoje. Use o Pix ou tente amanhã', HttpStatus.TOO_MANY_REQUESTS);
    }
  }

  /** Gravada antes da cobrança: se a resposta se perder, sobra o registro de que ela pode ter acontecido. */
  private async createAttempt(orderId: string, method: string, amountCents: number, expiresAt?: Date) {
    await this.prisma.payment.upsert({
      where: { orderId },
      create: { orderId, amountCents, method: 'CHECKOUT', transactionId: `SITE_${orderId}`, checkoutUrl: '' },
      update: {},
    });
    return this.prisma.paymentAttempt.create({ data: { orderId, method, amountCents, expiresAt, pixCode: '' } });
  }

  private async charge(id: string, send: () => Promise<ChargeResult>): Promise<ChargeResult> {
    try {
      const result = await send();
      await this.prisma.paymentAttempt.update({
        where: { id },
        data: { gatewayId: result.id, status: result.status, pixCode: result.pixCode ?? '' },
      });
      return result;
    } catch (error) {
      // Só o que o PagBank recusou com certeza é encerrado; sem resposta, o aviso dele ainda pode chegar.
      if (error instanceof HttpException && error.getStatus() !== HttpStatus.GATEWAY_TIMEOUT) {
        await this.prisma.paymentAttempt.update({ where: { id }, data: { status: AttemptStatus.DECLINED } });
      }
      throw error;
    }
  }
}

function explainDecline(code?: string): string {
  if (code === '10000') {
    return 'O pagamento não foi aprovado. Tente outro cartão ou use o Pix';
  }

  return 'O banco do cartão não aprovou o pagamento. Confira os dados, tente outro cartão ou use o Pix';
}
