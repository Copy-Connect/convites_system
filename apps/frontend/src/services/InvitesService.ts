import { ApiClient } from './ApiClient';
import { Order, type OrderGuest } from '@/models/Order';

const api = new ApiClient();

/** Acesso público ao convite, sem login. */
export const InvitesService = {
  async get(slug: string) {
    const data = await api.get<Partial<Order>>(`/public/invites/${encodeURIComponent(slug)}`);
    return new Order(data);
  },
  confirmGuests(slug: string, guests: OrderGuest[]) {
    return api.post<{ confirmed: number }>(`/public/invites/${encodeURIComponent(slug)}/rsvps`, {
      guests,
    });
  },
  claimGift(slug: string, giftId: string, name: string) {
    return api.post<{ token: string }>(
      `/public/invites/${encodeURIComponent(slug)}/gifts/${encodeURIComponent(giftId)}/claim`,
      { name },
    );
  },
  releaseGift(slug: string, giftId: string, token: string) {
    return api.post<{ released: boolean }>(
      `/public/invites/${encodeURIComponent(slug)}/gifts/${encodeURIComponent(giftId)}/release`,
      { token },
    );
  },
};
