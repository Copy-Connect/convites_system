import { BadRequestException } from '@nestjs/common';

export type Payer = { name: string; taxId: string };

/** Outro e-mail para o recibo, quando o PagBank não aceita o da conta. */
export function parsePayerEmail(value: unknown, accountEmail: string): string {
  if (value === undefined || value === '') {
    return accountEmail;
  }
  if (typeof value !== 'string' || value.length > 60 || !/^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(value.trim())) {
    throw new BadRequestException('Confira o e-mail do recibo');
  }

  return value.trim().toLowerCase();
}

/** Quem paga. O CPF é exigido pelo PagBank: vai direto para ele e não fica guardado aqui. */
export function parsePayer(rawName: unknown, rawTaxId: unknown): Payer {
  const name = typeof rawName === 'string' ? rawName.trim().replace(/\s+/g, ' ') : '';
  if (name.length < 3 || name.length > 100 || !/^[\p{L}\p{M}' .-]+$/u.test(name)) {
    throw new BadRequestException('Informe o nome completo de quem vai pagar');
  }

  const taxId = typeof rawTaxId === 'string' ? rawTaxId.replace(/\D/g, '') : '';
  if (!isCpf(taxId)) {
    throw new BadRequestException('Confira o CPF');
  }

  return { name, taxId };
}

function isCpf(value: string): boolean {
  if (!/^\d{11}$/.test(value) || /^(\d)\1+$/.test(value)) {
    return false;
  }

  return [9, 10].every((length) => {
    const sum = [...value.slice(0, length)].reduce((total, digit, index) => total + Number(digit) * (length + 1 - index), 0);
    return ((sum * 10) % 11) % 10 === Number(value[length]);
  });
}
