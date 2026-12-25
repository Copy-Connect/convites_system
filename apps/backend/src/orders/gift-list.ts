import { BadRequestException } from '@nestjs/common';

const MAX_GIFTS = 40;
const MAX_GIFT_NAME_LENGTH = 120;
const MAX_URL_LENGTH = 2000;

export type GiftInput = { id?: string; name: string; url: string };

/** O link vira um botão para os convidados: só aceita endereços da web. */
export function normalizeUrl(value: unknown): string {
  const raw = typeof value === 'string' ? value.trim() : '';
  if (!raw) {
    return '';
  }

  let url: URL | null = null;
  try {
    url = new URL(raw);
  } catch {
    // Tratado abaixo, junto com os protocolos recusados.
  }

  const isWebAddress = url && ['http:', 'https:'].includes(url.protocol) && !url.username;
  if (!url || !isWebAddress || url.href.length > MAX_URL_LENGTH) {
    throw new BadRequestException('Link inválido. Copie o endereço completo da loja');
  }

  return url.href;
}

export function normalizeGiftList(value: unknown): GiftInput[] {
  if (value === undefined || value === null) {
    return [];
  }

  if (!Array.isArray(value) || value.length > MAX_GIFTS) {
    throw new BadRequestException(`A lista pode ter no máximo ${MAX_GIFTS} presentes`);
  }

  return value.map((gift) => {
    const name = typeof gift?.name === 'string' ? gift.name.trim() : '';
    if (!name || name.length > MAX_GIFT_NAME_LENGTH) {
      throw new BadRequestException('Informe o nome de cada presente');
    }

    return {
      id: typeof gift.id === 'string' ? gift.id : undefined,
      name,
      url: normalizeUrl(gift.url),
    };
  });
}
