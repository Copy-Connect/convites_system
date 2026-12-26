export type OrderGuest = {
  name: string;
  age: number;
};

/** Resposta de um convidado. Quem não vai pode não ter idade. */
export type OrderRsvp = {
  id: string;
  name: string;
  age: number | null;
  attending: boolean;
  createdAt: string;
};

export type RsvpInput = Pick<OrderRsvp, 'name' | 'age' | 'attending'>;

export type RsvpList = {
  guests: OrderRsvp[];
  /** O dono quer receber e-mail quando alguém responde. */
  notify: boolean;
  /** O site tem o envio de e-mails configurado. */
  canNotify: boolean;
};

export type Gift = {
  id?: string;
  name: string;
  url: string;
};

/** Visão do convidado: sabe que está reservado, mas não por quem. */
export type PublicGift = Gift & { id: string; claimed: boolean };

/** Visão do dono do convite. */
export type GiftList = {
  giftListUrl: string;
  gifts: Array<Gift & { id: string; claimedBy: string | null }>;
};

export type MapPoint = { latitude: number; longitude: number };

export class Order {
  id?: string;
  name = '';
  age?: number;
  address = '';
  zipCode = '';
  street = '';
  addressNumber = '';
  neighborhood = '';
  city = '';
  stateCode = '';
  complement = '';
  referencePoint = '';
  /** AAAA-MM-DD e HH:MM, no horário do local da festa. */
  partyDate = '';
  partyTime = '';
  partyEndTime = '';
  inviteImageUrl = '';
  giftIdeas = '';
  giftListUrl = '';
  gifts: Array<Gift & Partial<PublicGift>> = [];
  possibleGuests: OrderGuest[] = [];
  themeSlug = '';
  themeName?: string | null;
  slug?: string;
  amountCents?: number | null;
  paymentStatus?: 'PENDING' | 'PAID' | 'FAILED' | null;
  status: 'PENDING' | 'PAID' | 'CANCELED' | 'GENERATED' = 'PENDING';
  createdAt?: string;
  updatedAt?: string;

  constructor(init?: Partial<Order>) {
    Object.assign(this, init);
  }
}
