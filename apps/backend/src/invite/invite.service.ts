import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { PaymentStatus } from '../payments/payment.types';
import { PrismaService } from '../prisma/prisma.service';

const MAX_GUESTS_PER_REQUEST = 20;
const MAX_GUESTS_PER_ORDER = 500;
const MAX_NAME_LENGTH = 80;
const MAX_AGE = 120;

@Injectable()
export class InviteService {
  constructor(private readonly prisma: PrismaService) {}

  /** Dados do convite para o convidado: não expõe id, usuário nem pagamento. */
  async getPublicInvite(slug: string) {
    const order = await this.findPaidOrder(slug);

    return {
      slug: order.slug,
      name: order.name,
      age: order.age,
      address: order.address,
      zipCode: order.zipCode,
      street: order.street,
      addressNumber: order.addressNumber,
      neighborhood: order.neighborhood,
      city: order.city,
      stateCode: order.stateCode,
      complement: order.complement,
      referencePoint: order.referencePoint,
      partyDate: order.partyDate,
      partyTime: order.partyTime,
      partyEndTime: order.partyEndTime,
      inviteImageUrl: order.inviteImageUrl,
      giftIdeas: order.giftIdeas,
      giftListUrl: order.giftListUrl,
      gifts: order.gifts.map(({ id, name, url, claimedAt }) => ({
        id,
        name,
        url,
        claimed: claimedAt !== null,
      })),
      themeSlug: order.theme?.slug ?? '',
    };
  }

  async confirmGuests(slug: string, rawGuests: unknown) {
    const guests = this.normalizeGuests(rawGuests);
    const order = await this.findPaidOrder(slug);

    await this.prisma.$transaction(async (tx) => {
      const current = await tx.rsvp.count({ where: { orderId: order.id } });
      if (current + guests.length > MAX_GUESTS_PER_ORDER) {
        throw new BadRequestException('Este convite atingiu o limite de confirmações');
      }

      await tx.rsvp.createMany({
        data: guests.map((guest) => ({ ...guest, orderId: order.id })),
      });
    });

    return { confirmed: guests.length };
  }

  /** Reserva o presente; o token devolvido é a única forma de o convidado desfazer. */
  async claimGift(slug: string, giftId: string, rawName: unknown) {
    const claimedBy = this.normalizeName(rawName, 'Informe seu nome para reservar o presente');
    const order = await this.findPaidOrder(slug);
    const claimToken = randomUUID();

    // A condição no próprio update impede que dois convidados reservem ao mesmo tempo.
    const { count } = await this.prisma.gift.updateMany({
      where: { id: giftId, orderId: order.id, claimedAt: null },
      data: { claimedBy, claimToken, claimedAt: new Date() },
    });

    if (!count) {
      if (!order.gifts.some((gift) => gift.id === giftId)) {
        throw new NotFoundException('Este presente não está mais na lista');
      }
      throw new ConflictException('Outro convidado acabou de reservar este presente');
    }

    return { token: claimToken };
  }

  async releaseGift(slug: string, giftId: string, token: unknown) {
    if (typeof token !== 'string' || !token) {
      throw new BadRequestException('Reserva inválida');
    }

    const order = await this.findPaidOrder(slug);
    const { count } = await this.prisma.gift.updateMany({
      where: { id: giftId, orderId: order.id, claimToken: token },
      data: { claimedBy: null, claimToken: null, claimedAt: null },
    });

    if (!count) {
      throw new NotFoundException('Reserva não encontrada');
    }

    return { released: true };
  }

  // Pedido inexistente e não pago respondem igual, para não revelar quais existem.
  private async findPaidOrder(slug: string) {
    const order = await this.prisma.order.findUnique({
      where: { slug },
      include: { theme: true, payment: true, gifts: { orderBy: { position: 'asc' } } },
    });

    if (!order || order.payment?.status !== PaymentStatus.PAID) {
      throw new NotFoundException('Convite não encontrado');
    }

    return order;
  }

  private normalizeGuests(rawGuests: unknown) {
    if (!Array.isArray(rawGuests) || !rawGuests.length) {
      throw new BadRequestException('Informe ao menos um convidado');
    }

    if (rawGuests.length > MAX_GUESTS_PER_REQUEST) {
      throw new BadRequestException(
        `Confirme no máximo ${MAX_GUESTS_PER_REQUEST} convidados por vez`,
      );
    }

    return rawGuests.map((guest) => {
      const name = this.normalizeName(guest?.name, 'Nome do convidado inválido');
      const age = guest?.age;

      if (!Number.isInteger(age) || age < 1 || age > MAX_AGE) {
        throw new BadRequestException('Idade do convidado inválida');
      }

      return { name, age: age as number };
    });
  }

  private normalizeName(rawName: unknown, message: string) {
    const name = typeof rawName === 'string' ? rawName.trim() : '';
    if (name.length < 2 || name.length > MAX_NAME_LENGTH) {
      throw new BadRequestException(message);
    }

    return name;
  }
}
