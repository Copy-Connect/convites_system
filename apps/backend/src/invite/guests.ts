import { BadRequestException } from '@nestjs/common';

export const MAX_GUESTS_PER_ORDER = 500;
const MAX_NAME_LENGTH = 80;
const MAX_AGE = 120;

export function normalizeName(rawName: unknown, message = 'Nome do convidado inválido'): string {
  const name = typeof rawName === 'string' ? rawName.trim() : '';
  if (name.length < 2 || name.length > MAX_NAME_LENGTH) {
    throw new BadRequestException(message);
  }

  return name;
}

export function normalizeAge(age: unknown): number {
  if (!Number.isInteger(age) || (age as number) < 1 || (age as number) > MAX_AGE) {
    throw new BadRequestException('Idade do convidado inválida');
  }

  return age as number;
}
