import { ApiClient } from './ApiClient';
import { Order, type MapPoint, type OrderGuest } from '@/models/Order';

const api = new ApiClient();

/** Acesso público ao convite, sem login. */
export const InvitesService = {
  async get(slug: string) {
    const data = await api.get<Partial<Order>>(`/public/invites/${encodeURIComponent(slug)}`);
    return new Order(data);
  },
  getLocation(slug: string) {
    return api.get<{ location: MapPoint | null }>(`/public/invites/${encodeURIComponent(slug)}/location`);
  },
  confirmGuests(slug: string, guests: OrderGuest[]) {
    return api.post<{ confirmed: number }>(`/public/invites/${encodeURIComponent(slug)}/rsvps`, {
      guests,
    });
  },
  decline(slug: string, name: string) {
    return api.post<{ declined: boolean }>(`/public/invites/${encodeURIComponent(slug)}/decline`, { name });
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
