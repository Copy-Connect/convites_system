import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { randomInt } from 'crypto';
import { getInvitePriceCents } from '../payments/payment.config';
import { PaymentStatus } from '../payments/payment.types';
import { PrismaService } from '../prisma/prisma.service';
import { normalizeGiftList, normalizeUrl } from './gift-list';
import { normalizePartySchedule, PartySchedule } from './party-schedule';

type CreateOrderInput = {
  userId: string;
  name?: string;
  age?: number;
  address?: string;
  zipCode?: string;
  street?: string;
  addressNumber?: string;
  neighborhood?: string;
  city?: string;
  stateCode?: string;
  complement?: string;
  referencePoint?: string;
  inviteImageUrl?: string;
  themeSlug?: string;
  giftIdeas?: string;
  partyDate?: unknown;
  partyTime?: unknown;
  partyEndTime?: unknown;
  giftListUrl?: unknown;
  gifts?: unknown;
  possibleGuests?: Array<{ name?: string; age?: number }>;
};

type SerializedGuest = {
  name: string;
  age: number;
};

type ThemeCatalogItem = {
  name: string;
  slug: string;
  bgUrl: string | null;
  musicUrl: string | null;
  fontUrl: string | null;
};

type NormalizedAddress = {
  address: string;
  zipCode: string;
  street: string;
  addressNumber: string;
  neighborhood: string;
  city: string;
  stateCode: string;
  complement: string;
  referencePoint: string;
};

// As colunas de texto curto do MySQL aceitam 191 caracteres.
const MAX_TEXT_LENGTH = 180;
const MAX_GIFT_IDEAS_LENGTH = 5_000;
const MAX_POSSIBLE_GUESTS = 200;
const MAX_AGE = 120;

const ORDER_INCLUDE = {
  theme: true,
  payment: true,
  gifts: { orderBy: { position: 'asc' } },
} satisfies Prisma.OrderInclude;

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  async list(userId: string) {
    const orders = await this.prisma.order.findMany({
      where: { userId },
      include: ORDER_INCLUDE,
      orderBy: { createdAt: 'desc' },
    });

    return orders.map((order) => this.serializeOrder(order));
  }

  async create(input: CreateOrderInput) {
    const name = this.requireString(input.name, 'Nome é obrigatório');
    const age = this.normalizeAge(input.age);
    const normalizedAddress = this.normalizeAddress(input);
    const theme = await this.findTheme(input.themeSlug);
    const slug = await this.generateUniqueSlug(name);
    const inviteImageUrl = this.normalizeInviteImage(input.inviteImageUrl);
    const giftIdeas = this.normalizeGiftIdeas(input.giftIdeas);
    const possibleGuests = this.normalizePossibleGuests(input.possibleGuests);
    const schedule = normalizePartySchedule(input);
    const giftListUrl = normalizeUrl(input.giftListUrl);
    const gifts = normalizeGiftList(input.gifts).map(({ name: giftName, url }, position) => ({
      name: giftName,
      url,
      position,
    }));

    const order = await this.prisma.order.create({
      data: {
        userId: input.userId,
        name,
        age,
        address: normalizedAddress.address,
        zipCode: normalizedAddress.zipCode,
        street: normalizedAddress.street,
        addressNumber: normalizedAddress.addressNumber,
        neighborhood: normalizedAddress.neighborhood,
        city: normalizedAddress.city,
        stateCode: normalizedAddress.stateCode,
        complement: normalizedAddress.complement,
        referencePoint: normalizedAddress.referencePoint,
        ...schedule,
        inviteImageUrl,
        giftIdeas,
        giftListUrl,
        gifts: { create: gifts },
        possibleGuests: JSON.stringify(possibleGuests),
        slug,
        themeId: theme?.id,
        status: 'PENDING',
        amountCents: getInvitePriceCents(),
      },
      include: ORDER_INCLUDE,
    });

    return this.serializeOrder(order);
  }

  async getById(userId: string, orderId: string) {
    const order = await this.prisma.order.findFirst({
      where: { id: orderId, userId },
      include: ORDER_INCLUDE,
    });

    if (!order) {
      throw new NotFoundException('Pedido não encontrado');
    }

    return this.serializeOrder(order);
  }

  async generateInvite(userId: string, orderId: string) {
    const order = await this.prisma.order.findFirst({
      where: { id: orderId, userId },
      include: { payment: true },
    });

    if (!order) {
      throw new NotFoundException('Pedido não encontrado');
    }

    if (order.payment?.status !== PaymentStatus.PAID) {
      throw new ForbiddenException('O convite só é liberado após a confirmação do pagamento');
    }

    await this.prisma.order.update({
      where: { id: order.id },
      data: { status: 'GENERATED' },
    });

    return { path: `/i/${order.slug}` };
  }

  async updateSchedule(userId: string, orderId: string, input: Partial<Record<keyof PartySchedule, unknown>>) {
    const { count } = await this.prisma.order.updateMany({
      where: { id: orderId, userId },
      data: normalizePartySchedule(input),
    });

    if (!count) {
      throw new NotFoundException('Pedido não encontrado');
    }

    return this.getById(userId, orderId);
  }

  async getGiftList(userId: string, orderId: string) {
    const order = await this.prisma.order.findFirst({
      where: { id: orderId, userId },
      select: {
        giftListUrl: true,
        gifts: {
          select: { id: true, name: true, url: true, claimedBy: true },
          orderBy: { position: 'asc' },
        },
      },
    });

    if (!order) {
      throw new NotFoundException('Pedido não encontrado');
    }

    return order;
  }

  /** Substitui a lista, preservando as reservas dos presentes que continuam nela. */
  async updateGiftList(
    userId: string,
    orderId: string,
    input: { giftListUrl?: unknown; gifts?: unknown },
  ) {
    const giftListUrl = normalizeUrl(input.giftListUrl);
    const gifts = normalizeGiftList(input.gifts);
    const current = await this.getGiftList(userId, orderId);
    const knownIds = new Set(current.gifts.map((gift) => gift.id));
    const keptIds = gifts.flatMap((gift) => (gift.id && knownIds.has(gift.id) ? [gift.id] : []));

    await this.prisma.$transaction(async (tx) => {
      await tx.order.update({ where: { id: orderId }, data: { giftListUrl } });
      await tx.gift.deleteMany({ where: { orderId, id: { notIn: keptIds } } });

      for (const [position, { id, name, url }] of gifts.entries()) {
        const data = { name, url, position };
        if (id && knownIds.has(id)) {
          await tx.gift.updateMany({ where: { id, orderId }, data });
        } else {
          await tx.gift.create({ data: { ...data, orderId } });
        }
      }
    });

    return this.getGiftList(userId, orderId);
  }

  /** O dono libera a reserva quando o convidado não consegue mais desfazer. */
  async releaseGift(userId: string, orderId: string, giftId: string) {
    await this.prisma.gift.updateMany({
      where: { id: giftId, order: { id: orderId, userId } },
      data: { claimedBy: null, claimToken: null, claimedAt: null },
    });

    return this.getGiftList(userId, orderId);
  }

  private serializeOrder(order: PartySchedule & {
    id: string;
    name: string;
    age: number;
    address: string;
    zipCode: string;
    street: string;
    addressNumber: string;
    neighborhood: string;
    city: string;
    stateCode: string;
    complement: string;
    referencePoint: string;
    inviteImageUrl: string;
    giftIdeas: string;
    giftListUrl: string;
    gifts: Array<{ id: string; name: string; url: string; claimedAt: Date | null }>;
    possibleGuests: string;
    slug: string;
    status: string;
    amountCents: number | null;
    createdAt: Date;
    updatedAt: Date;
    theme: { slug: string; name: string } | null;
    payment?: { status: string } | null;
  }) {
    return {
      id: order.id,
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
      // O nome de quem reservou só sai em getGiftList, para a prévia mostrar o que o convidado vê.
      gifts: order.gifts.map(({ id, name: giftName, url, claimedAt }) => ({
        id,
        name: giftName,
        url,
        claimed: claimedAt !== null,
      })),
      possibleGuests: this.parsePossibleGuests(order.possibleGuests),
      slug: order.slug,
      status: order.status,
      // Enquanto não foi pago, vale o preço atual.
      amountCents: order.payment?.status === PaymentStatus.PAID ? order.amountCents : getInvitePriceCents(),
      themeSlug: order.theme?.slug ?? '',
      themeName: order.theme?.name ?? null,
      paymentStatus: order.payment?.status ?? null,
      createdAt: order.createdAt.toISOString(),
      updatedAt: order.updatedAt.toISOString(),
    };
  }

  private async findTheme(rawThemeSlug?: string) {
    const normalized = this.normalizeThemeSlug(rawThemeSlug);
    if (!normalized) {
      return null;
    }

    const catalogItem = this.getThemeCatalog()[normalized];
    if (catalogItem) {
      return this.prisma.theme.upsert({
        where: { slug: catalogItem.slug },
        update: catalogItem,
        create: catalogItem,
      });
    }

    return this.prisma.theme.findUnique({
      where: { slug: normalized },
    });
  }

  private normalizeThemeSlug(themeSlug?: string) {
    if (typeof themeSlug !== 'string' || !themeSlug.trim()) {
      return null;
    }

    const normalized = themeSlug
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

    const aliases: Record<string, string> = {
      mario: 'super-mario',
      'super mario': 'super-mario',
      'super-mario': 'super-mario',
      futebol: 'futebol',
      unicornio: 'unicornio',
      'homem aranha': 'homem-aranha',
      'homem-aranha': 'homem-aranha',
      spiderman: 'homem-aranha',
      'spider-man': 'homem-aranha',
      'aranha verso': 'aranhaverso',
      'capitao america': 'capitao-america',
      'guardioes da galaxia': 'guardioes-da-galaxia',
      'homem de ferro': 'homem-de-ferro',
      'jovens titas': 'jovens-titans',
      'liga da justica': 'liga-da-justica',
      'miles morales': 'miles-morales',
      'mulher maravilha': 'mulher-maravilha',
      'os incriveis': 'os-incriveis',
      'pantera negra': 'pantera-negra',
      pjmask: 'pj-masks',
      'pj masks': 'pj-masks',
      'bob esponja': 'bob-esponja',
      'galinha pintadinha': 'galinha-pintadinha',
      minion: 'minions',
      'mundo bita': 'mundo-bita',
      'patrulha canina': 'patrulha-canina',
      'peppa pig': 'peppa-pig',
      peppa: 'peppa-pig',
      'scooby doo': 'scooby-doo',
      'turma da monica': 'turma-da-monica',
    };

    return aliases[normalized] ?? normalized.replace(/\s+/g, '-');
  }

  private normalizeAddress(input: CreateOrderInput): NormalizedAddress {
    const street = this.normalizeOptionalString(input.street);
    const city = this.normalizeOptionalString(input.city);
    const stateCode = this.normalizeOptionalString(input.stateCode).toUpperCase();

    if (street || city || stateCode) {
      const zipCode = this.normalizeZipCode(input.zipCode);
      const addressNumber = this.requireString(input.addressNumber, 'Número é obrigatório');
      const neighborhood = this.requireString(input.neighborhood, 'Bairro é obrigatório');
      const normalizedStreet = this.requireString(input.street, 'Rua é obrigatória');
      const normalizedCity = this.requireString(input.city, 'Cidade é obrigatória');
      const normalizedStateCode = this.normalizeStateCode(input.stateCode);
      const complement = this.normalizeOptionalString(input.complement);
      const referencePoint = this.normalizeOptionalString(input.referencePoint);

      return {
        address: this.formatAddress({
          zipCode,
          street: normalizedStreet,
          addressNumber,
          neighborhood,
          city: normalizedCity,
          stateCode: normalizedStateCode,
          complement,
          referencePoint,
        }),
        zipCode,
        street: normalizedStreet,
        addressNumber,
        neighborhood,
        city: normalizedCity,
        stateCode: normalizedStateCode,
        complement,
        referencePoint,
      };
    }

    const address = this.requireString(input.address, 'Endereço é obrigatório');

    return {
      address,
      zipCode: '',
      street: '',
      addressNumber: '',
      neighborhood: '',
      city: '',
      stateCode: '',
      complement: '',
      referencePoint: '',
    };
  }

  private normalizeZipCode(value?: string) {
    const digits = String(value || '').replace(/\D/g, '');
    if (digits.length !== 8) {
      throw new BadRequestException('CEP inválido');
    }

    return digits;
  }

  private normalizeStateCode(value?: string) {
    const normalized = this.requireString(value, 'UF é obrigatória').toUpperCase();
    if (normalized.length !== 2) {
      throw new BadRequestException('UF inválida');
    }

    return normalized;
  }

  private formatAddress(address: Omit<NormalizedAddress, 'address'>) {
    const lines = [
      `${address.street}, ${address.addressNumber}`,
      `${address.neighborhood} • ${address.city} - ${address.stateCode}`,
      `CEP: ${this.formatZipCode(address.zipCode)}`,
    ];

    if (address.complement) {
      lines.push(`Complemento: ${address.complement}`);
    }

    if (address.referencePoint) {
      lines.push(`Referência: ${address.referencePoint}`);
    }

    return lines.join('\n');
  }

  private formatZipCode(value: string) {
    return `${value.slice(0, 5)}-${value.slice(5)}`;
  }

  private normalizeAge(age?: number, message = 'Idade inválida') {
    if (!Number.isInteger(age) || Number(age) <= 0 || Number(age) > MAX_AGE) {
      throw new BadRequestException(message);
    }

    return Number(age);
  }

  private requireString(value: string | undefined, message: string) {
    if (typeof value !== 'string' || !value.trim()) {
      throw new BadRequestException(message);
    }

    return this.normalizeOptionalString(value);
  }

  private normalizeOptionalString(value?: string) {
    const normalized = typeof value === 'string' ? value.trim() : '';
    if (normalized.length > MAX_TEXT_LENGTH) {
      throw new BadRequestException(`Texto longo demais: use até ${MAX_TEXT_LENGTH} caracteres por campo`);
    }

    return normalized;
  }

  private normalizeInviteImage(value?: string) {
    const normalized = typeof value === 'string' ? value.trim() : '';
    if (!normalized) {
      return '';
    }

    if (normalized.length > 5_000_000) {
      throw new BadRequestException('Imagem do convite excede o tamanho permitido');
    }

    // Confere o texto inteiro e o começo do arquivo, para nada além de uma foto chegar aos convidados.
    const base64 = /^data:image\/(?:png|jpe?g|webp);base64,([A-Za-z0-9+/]+={0,2})$/.exec(normalized)?.[1];
    const isPhoto = base64 && /^(?:\/9j\/|iVBORw0KGgo|UklGR)/.test(base64);
    if (!isPhoto) {
      throw new BadRequestException('Imagem do convite inválida');
    }

    return normalized;
  }

  private normalizeGiftIdeas(value?: string) {
    if (typeof value !== 'string') {
      return '';
    }

    if (value.length > MAX_GIFT_IDEAS_LENGTH) {
      throw new BadRequestException('O texto das ideias de presente é longo demais');
    }

    return value
      .split(/\r?\n/)
      .map((item) => item.trim())
      .filter(Boolean)
      .join('\n');
  }

  private normalizePossibleGuests(possibleGuests?: Array<{ name?: string; age?: number }>) {
    if (!Array.isArray(possibleGuests)) {
      return [] as SerializedGuest[];
    }

    if (possibleGuests.length > MAX_POSSIBLE_GUESTS) {
      throw new BadRequestException(`A lista pode ter no máximo ${MAX_POSSIBLE_GUESTS} convidados`);
    }

    return possibleGuests
      .map((guest, index) => {
        const name = typeof guest?.name === 'string' ? this.normalizeOptionalString(guest.name) : '';
        const age = guest?.age;

        if (!name && (age === undefined || age === null || age === 0)) {
          return null;
        }

        if (!name) {
          throw new BadRequestException(`Nome do convidado ${index + 1} é obrigatório`);
        }

        return {
          name,
          age: this.normalizeAge(age, `Idade do convidado ${index + 1} inválida`),
        };
      })
      .filter((guest): guest is SerializedGuest => Boolean(guest));
  }

  private parsePossibleGuests(rawValue: string) {
    if (!rawValue) {
      return [] as SerializedGuest[];
    }

    try {
      const parsed = JSON.parse(rawValue);
      if (!Array.isArray(parsed)) {
        return [] as SerializedGuest[];
      }

      return parsed
        .map((guest) => ({
          name: typeof guest?.name === 'string' ? guest.name.trim() : '',
          age: Number(guest?.age),
        }))
        .filter((guest) => guest.name && Number.isInteger(guest.age) && guest.age > 0);
    } catch {
      return [] as SerializedGuest[];
    }
  }

  private getThemeCatalog(): Record<string, ThemeCatalogItem> {
    return {
      'a-pequena-sereia': {
        name: 'A Pequena Sereia',
        slug: 'a-pequena-sereia',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'a-bela-e-a-fera': {
        name: 'A Bela e a Fera',
        slug: 'a-bela-e-a-fera',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      aladdin: {
        name: 'Aladdin',
        slug: 'aladdin',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'branca-de-neve': {
        name: 'Branca de Neve',
        slug: 'branca-de-neve',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'buzz-lightyear': {
        name: 'Buzz Lightyear',
        slug: 'buzz-lightyear',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      carros: {
        name: 'Carros',
        slug: 'carros',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      cinderela: {
        name: 'Cinderela',
        slug: 'cinderela',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'divertida-mente': {
        name: 'Divertida Mente',
        slug: 'divertida-mente',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      encanto: {
        name: 'Encanto',
        slug: 'encanto',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      frozen: {
        name: 'Frozen',
        slug: 'frozen',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      mickey: {
        name: 'Mickey',
        slug: 'mickey',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      minnie: {
        name: 'Minnie',
        slug: 'minnie',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      moana: {
        name: 'Moana',
        slug: 'moana',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      pateta: {
        name: 'Pateta',
        slug: 'pateta',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'pato-donald': {
        name: 'Pato Donald',
        slug: 'pato-donald',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      rapunzel: {
        name: 'Rapunzel',
        slug: 'rapunzel',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'o-rei-leao': {
        name: 'O Rei Leão',
        slug: 'o-rei-leao',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      stitch: {
        name: 'Stitch',
        slug: 'stitch',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'toy-story': {
        name: 'Toy Story',
        slug: 'toy-story',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      woody: {
        name: 'Woody',
        slug: 'woody',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      beyblade: {
        name: 'Beyblade',
        slug: 'beyblade',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'demon-slayer': {
        name: 'Demon Slayer',
        slug: 'demon-slayer',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      digimon: {
        name: 'Digimon',
        slug: 'digimon',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'dragon-ball-z': {
        name: 'Dragon Ball Z',
        slug: 'dragon-ball-z',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'hello-kitty': {
        name: 'Hello Kitty',
        slug: 'hello-kitty',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'jujutsu-kaisen': {
        name: 'Jujutsu Kaisen',
        slug: 'jujutsu-kaisen',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      kuromi: {
        name: 'Kuromi',
        slug: 'kuromi',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'my-melody': {
        name: 'My Melody',
        slug: 'my-melody',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'my-hero-academia': {
        name: 'My Hero Academia',
        slug: 'my-hero-academia',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      naruto: {
        name: 'Naruto',
        slug: 'naruto',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'one-piece': {
        name: 'One Piece',
        slug: 'one-piece',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'sailor-moon': {
        name: 'Sailor Moon',
        slug: 'sailor-moon',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      totoro: {
        name: 'Totoro',
        slug: 'totoro',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'yu-gi-oh': {
        name: 'Yu-Gi-Oh!',
        slug: 'yu-gi-oh',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'one-punch-man': {
        name: 'One Punch Man',
        slug: 'one-punch-man',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'among-us': {
        name: 'Among Us',
        slug: 'among-us',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'brawl-stars': {
        name: 'Brawl Stars',
        slug: 'brawl-stars',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'crash-bandicoot': {
        name: 'Crash Bandicoot',
        slug: 'crash-bandicoot',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'fall-guys': {
        name: 'Fall Guys',
        slug: 'fall-guys',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      fortnite: {
        name: 'Fortnite',
        slug: 'fortnite',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'free-fire': {
        name: 'Free Fire',
        slug: 'free-fire',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      kirby: {
        name: 'Kirby',
        slug: 'kirby',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'luigi-s-mansion': {
        name: "Luigi's Mansion",
        slug: 'luigi-s-mansion',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'mario-kart': {
        name: 'Mario Kart',
        slug: 'mario-kart',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'mario-world': {
        name: 'Mario World',
        slug: 'mario-world',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      minecraft: {
        name: 'Minecraft',
        slug: 'minecraft',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'pac-man': {
        name: 'Pac-Man',
        slug: 'pac-man',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      pokemon: {
        name: 'Pokémon',
        slug: 'pokemon',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'princesa-peach': {
        name: 'Princesa Peach',
        slug: 'princesa-peach',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      roblox: {
        name: 'Roblox',
        slug: 'roblox',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      sonic: {
        name: 'Sonic',
        slug: 'sonic',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'smash-bros': {
        name: 'Super Smash Bros.',
        slug: 'smash-bros',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      zelda: {
        name: 'Zelda',
        slug: 'zelda',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      bluey: {
        name: 'Bluey',
        slug: 'bluey',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'bob-esponja': {
        name: 'Bob Esponja',
        slug: 'bob-esponja',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'galinha-pintadinha': {
        name: 'Galinha Pintadinha',
        slug: 'galinha-pintadinha',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      minions: {
        name: 'Minions',
        slug: 'minions',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'mundo-bita': {
        name: 'Mundo Bita',
        slug: 'mundo-bita',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'patrulha-canina': {
        name: 'Patrulha Canina',
        slug: 'patrulha-canina',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'peppa-pig': {
        name: 'Peppa Pig',
        slug: 'peppa-pig',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'scooby-doo': {
        name: 'Scooby-Doo',
        slug: 'scooby-doo',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'turma-da-monica': {
        name: 'Turma da Mônica',
        slug: 'turma-da-monica',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'super-mario': {
        name: 'Super Mario',
        slug: 'super-mario',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      futebol: {
        name: 'Futebol',
        slug: 'futebol',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      unicornio: {
        name: 'Unicórnio',
        slug: 'unicornio',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'homem-aranha': {
        name: 'Homem-Aranha',
        slug: 'homem-aranha',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      aquaman: {
        name: 'Aquaman',
        slug: 'aquaman',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      aranhaverso: {
        name: 'Aranhaverso',
        slug: 'aranhaverso',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      batman: {
        name: 'Batman',
        slug: 'batman',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'capitao-america': {
        name: 'Capitão América',
        slug: 'capitao-america',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      flash: {
        name: 'Flash',
        slug: 'flash',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'guardioes-da-galaxia': {
        name: 'Guardiões da Galáxia',
        slug: 'guardioes-da-galaxia',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'homem-de-ferro': {
        name: 'Homem de Ferro',
        slug: 'homem-de-ferro',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      hulk: {
        name: 'Hulk',
        slug: 'hulk',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'jovens-titans': {
        name: 'Jovens Titãs',
        slug: 'jovens-titans',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      ladybug: {
        name: 'Ladybug',
        slug: 'ladybug',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'liga-da-justica': {
        name: 'Liga da Justiça',
        slug: 'liga-da-justica',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'miles-morales': {
        name: 'Miles Morales',
        slug: 'miles-morales',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'mulher-maravilha': {
        name: 'Mulher-Maravilha',
        slug: 'mulher-maravilha',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'os-incriveis': {
        name: 'Os Incríveis',
        slug: 'os-incriveis',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'pantera-negra': {
        name: 'Pantera Negra',
        slug: 'pantera-negra',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'pj-masks': {
        name: 'PJ Masks',
        slug: 'pj-masks',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      superman: {
        name: 'Superman',
        slug: 'superman',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      thor: {
        name: 'Thor',
        slug: 'thor',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      vingadores: {
        name: 'Vingadores',
        slug: 'vingadores',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'boteco-do-aniversariante': {
        name: 'Boteco do Aniversariante',
        slug: 'boteco-do-aniversariante',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'boletos-vencidos': {
        name: 'Boletos Vencidos',
        slug: 'boletos-vencidos',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'blogueirinha': {
        name: 'Blogueirinha',
        slug: 'blogueirinha',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'churrasco-do-patrao': {
        name: 'Churrasco do Patrão',
        slug: 'churrasco-do-patrao',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'sexta-feira-sua-linda': {
        name: 'Sexta-feira, Sua Linda',
        slug: 'sexta-feira-sua-linda',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'a-coluna-ja-era': {
        name: 'A Coluna Já Era',
        slug: 'a-coluna-ja-era',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'procurado-vivo-ou-cansado': {
        name: 'Procurado: Vivo ou Cansado',
        slug: 'procurado-vivo-ou-cansado',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'plantao-urgente': {
        name: 'Plantão Urgente',
        slug: 'plantao-urgente',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'barraco-no-grupo-da-familia': {
        name: 'Barraco no Grupo da Família',
        slug: 'barraco-no-grupo-da-familia',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'academia-amanha-eu-vou': {
        name: 'Academia? Amanhã Eu Vou',
        slug: 'academia-amanha-eu-vou',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'louca-das-plantas': {
        name: 'Louca das Plantas',
        slug: 'louca-das-plantas',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'mae-e-pai-de-pet': {
        name: 'Pai/Mãe de Pet',
        slug: 'mae-e-pai-de-pet',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'modo-aviao': {
        name: 'Modo Avião',
        slug: 'modo-aviao',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'karaoke-desafinado': {
        name: 'Karaokê Desafinado',
        slug: 'karaoke-desafinado',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'novela-das-nove': {
        name: 'Novela das Nove',
        slug: 'novela-das-nove',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'rainha-do-cafe': {
        name: 'Rainha do Café',
        slug: 'rainha-do-cafe',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'pix-da-amizade': {
        name: 'Pix da Amizade',
        slug: 'pix-da-amizade',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'baile-da-saudade': {
        name: 'Baile da Saudade',
        slug: 'baile-da-saudade',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'vinho-e-fofoca': {
        name: 'Vinho e Fofoca',
        slug: 'vinho-e-fofoca',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'atualizacao-disponivel': {
        name: 'Atualização Disponível',
        slug: 'atualizacao-disponivel',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'leao-de-juda': {
        name: 'Leão de Judá',
        slug: 'leao-de-juda',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'o-senhor-e-meu-pastor': {
        name: 'O Senhor é Meu Pastor',
        slug: 'o-senhor-e-meu-pastor',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'asas-como-aguia': {
        name: 'Asas como Águia',
        slug: 'asas-como-aguia',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'ate-aqui-nos-ajudou-o-senhor': {
        name: 'Até Aqui nos Ajudou o Senhor',
        slug: 'ate-aqui-nos-ajudou-o-senhor',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'este-e-o-dia': {
        name: 'Este é o Dia',
        slug: 'este-e-o-dia',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'mulher-virtuosa': {
        name: 'Mulher Virtuosa',
        slug: 'mulher-virtuosa',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'armadura-de-deus': {
        name: 'Armadura de Deus',
        slug: 'armadura-de-deus',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'videira-verdadeira': {
        name: 'Videira Verdadeira',
        slug: 'videira-verdadeira',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'luz-do-mundo': {
        name: 'Luz do Mundo',
        slug: 'luz-do-mundo',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'noite-de-louvor': {
        name: 'Noite de Louvor',
        slug: 'noite-de-louvor',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'arca-de-noe': {
        name: 'Arca de Noé',
        slug: 'arca-de-noe',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'jardim-da-criacao': {
        name: 'Jardim da Criação',
        slug: 'jardim-da-criacao',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'ovelhinha-do-bom-pastor': {
        name: 'Ovelhinha do Bom Pastor',
        slug: 'ovelhinha-do-bom-pastor',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'davi-o-pequeno-valente': {
        name: 'Davi, o Pequeno Valente',
        slug: 'davi-o-pequeno-valente',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'daniel-e-os-leoes': {
        name: 'Daniel e os Leões Amigos',
        slug: 'daniel-e-os-leoes',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'jonas-e-o-grande-peixe': {
        name: 'Jonas e o Grande Peixe',
        slug: 'jonas-e-o-grande-peixe',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'moises-e-o-mar-aberto': {
        name: 'Moisés e o Mar Aberto',
        slug: 'moises-e-o-mar-aberto',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'jose-e-a-tunica-colorida': {
        name: 'José e a Túnica Colorida',
        slug: 'jose-e-a-tunica-colorida',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'rainha-ester': {
        name: 'Rainha Ester',
        slug: 'rainha-ester',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
      'presente-de-deus': {
        name: 'Presente de Deus',
        slug: 'presente-de-deus',
        bgUrl: null,
        musicUrl: null,
        fontUrl: null,
      },
    };
  }

  private async generateUniqueSlug(name: string) {
    const base =
      name
        .trim()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 36) || 'convite';

    for (let attempt = 0; attempt < 5; attempt += 1) {
      // O link dá acesso ao endereço da festa, então precisa ser difícil de adivinhar.
      const suffix = Array.from({ length: 12 }, () => randomInt(36).toString(36)).join('');
      const slug = `${base}-${suffix}`;
      const existing = await this.prisma.order.findUnique({ where: { slug } });
      if (!existing) {
        return slug;
      }
    }

    throw new BadRequestException('Não foi possível gerar o link do convite');
  }
}
