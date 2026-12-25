import { BadRequestException } from '@nestjs/common';

export type PartySchedule = { partyDate: string; partyTime: string; partyEndTime: string };

const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

function isRealDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  // Datas como 31/02 viram outro dia ou ficam inválidas; a comparação recusa as duas.
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

/**
 * Data e hora ficam em texto, no horário do local da festa, sem fuso:
 * o convidado deve ler exatamente o que a família digitou.
 */
export function normalizePartySchedule(input: Partial<Record<keyof PartySchedule, unknown>>): PartySchedule {
  const read = (value: unknown) => (typeof value === 'string' ? value.trim() : '');
  const partyDate = read(input.partyDate);
  const partyTime = read(input.partyTime);
  const partyEndTime = read(input.partyEndTime);

  if (!partyDate && !partyTime && !partyEndTime) {
    return { partyDate, partyTime, partyEndTime };
  }

  if (!isRealDate(partyDate)) {
    throw new BadRequestException('Informe uma data válida para a festa');
  }

  if (!TIME.test(partyTime) || (partyEndTime && !TIME.test(partyEndTime))) {
    throw new BadRequestException('Informe um horário válido para a festa');
  }

  if (partyEndTime === partyTime) {
    throw new BadRequestException('O término precisa ser diferente do início');
  }

  return { partyDate, partyTime, partyEndTime };
}
