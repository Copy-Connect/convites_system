import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

const STATUSES = ['PENDING', 'APPROVED', 'REJECTED', 'AVAILABLE'];
const MAX_PENDING_PER_USER = 5;
const LIST_LIMIT = 200;

@Injectable()
export class ThemeRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  list(userId: string) {
    return this.prisma.themeRequest.findMany({
      where: { userId },
      omit: { userId: true },
      orderBy: { createdAt: 'desc' },
      take: LIST_LIMIT,
    });
  }

  async create(userId: string, input: Record<string, unknown>) {
    const theme = this.text(input.theme, 100);
    const details = this.text(input.details, 1000);
    const phone = this.text(input.phone, 30).replace(/\D/g, '');
    const partyDate = this.text(input.partyDate, 10);

    if (theme.length < 2) {
      throw new BadRequestException('Diga qual é o tema ou personagem');
    }
    if (!/^\d{10,13}$/.test(phone)) {
      throw new BadRequestException('Informe o WhatsApp com DDD');
    }
    if (partyDate && (!/^\d{4}-\d{2}-\d{2}$/.test(partyDate) || Number.isNaN(Date.parse(partyDate)))) {
      throw new BadRequestException('Data da festa inválida');
    }

    const pending = await this.prisma.themeRequest.count({ where: { userId, status: 'PENDING' } });
    if (pending >= MAX_PENDING_PER_USER) {
      throw new BadRequestException(`Você já tem ${MAX_PENDING_PER_USER} pedidos em análise. Aguarde a resposta para pedir mais`);
    }

    return this.prisma.themeRequest.create({
      data: { userId, theme, details, phone, partyDate },
      omit: { userId: true },
    });
  }

  listAll() {
    return this.prisma.themeRequest.findMany({
      include: { user: { select: { name: true, email: true } } },
      orderBy: { createdAt: 'desc' },
      take: LIST_LIMIT,
    });
  }

  async answer(id: string, input: Record<string, unknown>) {
    const status = String(input.status ?? '');
    if (!STATUSES.includes(status)) {
      throw new BadRequestException('Situação inválida');
    }

    const current = await this.prisma.themeRequest.findUnique({ where: { id } });
    if (!current) {
      throw new NotFoundException('Pedido não encontrado');
    }

    return this.prisma.themeRequest.update({
      where: { id },
      data: {
        status,
        answer: this.text(input.answer, 180),
        // Marcar como pronto não reinicia o prazo contado da aprovação.
        decidedAt: status === 'PENDING' ? null : status === 'AVAILABLE' ? (current.decidedAt ?? new Date()) : new Date(),
      },
      include: { user: { select: { name: true, email: true } } },
    });
  }

  private text(value: unknown, max: number) {
    const text = typeof value === 'string' ? value.trim() : '';
    if (text.length > max) {
      throw new BadRequestException(`Texto longo demais: use até ${max} caracteres`);
    }

    return text;
  }
}
