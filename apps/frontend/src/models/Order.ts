export type OrderGuest = {
  name: string;
  age: number;
};

export type OrderRsvp = OrderGuest & {
  id: string;
  createdAt: string;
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
