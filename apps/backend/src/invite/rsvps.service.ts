import { BadRequestException, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { getMailConfig, getSiteUrl } from '../env';
import { MailService } from '../mail/mail.service';
import { PrismaService } from '../prisma/prisma.service';
import { MAX_GUESTS_PER_ORDER, normalizeAge, normalizeName } from './guests';

const HOUR = 60 * 60_000;

export type RsvpInput = { name: string; age: number | null; attending: boolean };
type RawRsvp = { name?: unknown; age?: unknown; attending?: unknown };

/** Lista de convidados: o que chega pelo convite e o que o dono muda na página dele. */
@Injectable()
export class RsvpsService {
  private readonly logger = new Logger(RsvpsService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly mail: MailService,
  ) {}

  async list(userId: string, orderId: string) {
    const order = await this.prisma.order.findFirst({
      where: { id: orderId, userId },
      select: {
        notifyRsvps: true,
        rsvps: {
          select: { id: true, name: true, age: true, attending: true, createdAt: true },
          orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        },
      },
    });
    if (!order) {
      throw new NotFoundException('Pedido não encontrado');
    }

    // Quem já viu a lista volta a ser avisado das próximas respostas.
    await this.prisma.order.updateMany({ where: { id: orderId, userId }, data: { rsvpsSeenAt: new Date() } });
    return { guests: order.rsvps, notify: order.notifyRsvps, canNotify: getMailConfig() !== null };
  }

  async add(userId: string, orderId: string, input: RawRsvp) {
    const guest = parseRsvp(input);
    await this.requireOwner(userId, orderId);
    await this.save(orderId, [guest]);
    return this.list(userId, orderId);
  }

  async update(userId: string, orderId: string, rsvpId: string, input: RawRsvp) {
    const { count } = await this.prisma.rsvp.updateMany({
      where: { id: rsvpId, orderId, order: { userId } },
      data: parseRsvp(input),
    });
    if (!count) {
      throw new NotFoundException('Este convidado não está mais na lista');
    }
    return this.list(userId, orderId);
  }

  /** Apagar duas vezes não é erro: o resultado é o mesmo. */
  async remove(userId: string, orderId: string, rsvpId: string) {
    await this.prisma.rsvp.deleteMany({ where: { id: rsvpId, orderId, order: { userId } } });
    return this.list(userId, orderId);
  }

  async setNotice(userId: string, orderId: string, enabled: unknown) {
    if (typeof enabled !== 'boolean') {
      throw new BadRequestException('Escolha se quer receber os avisos');
    }
    await this.prisma.order.updateMany({ where: { id: orderId, userId }, data: { notifyRsvps: enabled } });
    return this.list(userId, orderId);
  }

  /** Resposta que veio do convite: grava e avisa o dono, sem fazer o convidado esperar o e-mail. */
  async receive(orderId: string, guests: RsvpInput[]) {
    await this.save(orderId, guests);
    this.notifyOwner(orderId).catch((error: Error) => this.logger.error(`O aviso de resposta falhou: ${error.message}`));
  }

  private save(orderId: string, guests: RsvpInput[]) {
    return this.prisma.$transaction(async (tx) => {
      const current = await tx.rsvp.count({ where: { orderId } });
      if (current + guests.length > MAX_GUESTS_PER_ORDER) {
        throw new BadRequestException('Este convite atingiu o limite de convidados');
      }
      await tx.rsvp.createMany({ data: guests.map((guest) => ({ ...guest, orderId })) });
    });
  }

  private async requireOwner(userId: string, orderId: string) {
    if (!(await this.prisma.order.count({ where: { id: orderId, userId } }))) {
      throw new NotFoundException('Pedido não encontrado');
    }
  }

  /**
   * No máximo um aviso por hora, e só depois que a pessoa viu os anteriores; se ela não abrir a lista, um por dia.
   * A condição no próprio update impede dois e-mails quando duas famílias respondem juntas.
   */
  private async notifyOwner(orderId: string) {
    if (!getMailConfig()) {
      return;
    }

    const now = Date.now();
    const { count } = await this.prisma.order.updateMany({
      where: {
        id: orderId,
        notifyRsvps: true,
        OR: [
          { rsvpNotifiedAt: null },
          { rsvpNotifiedAt: { lt: new Date(now - 24 * HOUR) } },
          { rsvpNotifiedAt: { lt: new Date(now - HOUR) }, rsvpsSeenAt: { gt: this.prisma.order.fields.rsvpNotifiedAt } },
        ],
      },
      data: { rsvpNotifiedAt: new Date(now) },
    });
    if (!count) {
      return;
    }

    const { user } = await this.prisma.order.findUniqueOrThrow({
      where: { id: orderId },
      select: { user: { select: { email: true } } },
    });
    await this.mail.send({
      to: user.email,
      subject: 'Chegou resposta de convidado',
      text: 'Alguém respondeu ao seu convite no ConviPlay. Abra a lista para ver quem vai e quem não poderá ir.',
      action: { label: 'Ver a lista', url: `${getSiteUrl()}/orders/${orderId}#convidados` },
      note: 'Para não encher sua caixa, juntamos as respostas: é no máximo um aviso por hora. Você pode desligar os avisos na própria lista.',
    });
  }
}

function parseRsvp(input: RawRsvp): RsvpInput {
  const name = normalizeName(input?.name);
  const attending = input?.attending !== false;
  // Para quem não vai, a idade não faz falta.
  const age = !attending && input?.age == null ? null : normalizeAge(input?.age);
  return { name, age, attending };
}
