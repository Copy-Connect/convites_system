import { ApiClient } from './ApiClient';
import type { Gift, GiftList, MapPoint, Order, RsvpInput, RsvpList } from '@/models/Order';

const api = new ApiClient();

type OrdersQuery = {
  search?: string;
  status?: string;
  page?: number;
  limit?: number;
};

export const OrdersService = {
  list(params?: OrdersQuery) {
    return api.get<Order[]>('/orders', params);
  },
  create(
    input: Pick<
      Order,
      | 'name'
      | 'age'
      | 'address'
      | 'zipCode'
      | 'street'
      | 'addressNumber'
      | 'neighborhood'
      | 'city'
      | 'stateCode'
      | 'complement'
      | 'referencePoint'
      | 'partyDate'
      | 'partyTime'
      | 'partyEndTime'
      | 'inviteImageUrl'
      | 'themeSlug'
      | 'giftListUrl'
      | 'gifts'
      | 'possibleGuests'
    >,
  ) {
    return api.post<Order>('/orders', input);
  },
  get(id: string) {
    return api.get<Order>(`/orders/${id}`);
  },
  getLocation(id: string) {
    return api.get<{ location: MapPoint | null }>(`/orders/${id}/location`);
  },
  listRsvps(id: string) {
    return api.get<RsvpList>(`/orders/${id}/rsvps`);
  },
  addRsvp(id: string, input: RsvpInput) {
    return api.post<RsvpList>(`/orders/${id}/rsvps`, input);
  },
  updateRsvp(id: string, rsvpId: string, input: RsvpInput) {
    return api.put<RsvpList>(`/orders/${id}/rsvps/${rsvpId}`, input);
  },
  removeRsvp(id: string, rsvpId: string) {
    return api.del<RsvpList>(`/orders/${id}/rsvps/${rsvpId}`);
  },
  setRsvpNotice(id: string, enabled: boolean) {
    return api.put<RsvpList>(`/orders/${id}/rsvp-notice`, { enabled });
  },
  updateSchedule(id: string, input: Pick<Order, 'partyDate' | 'partyTime' | 'partyEndTime'>) {
    return api.put<Order>(`/orders/${id}/schedule`, input);
  },
  getGiftList(id: string) {
    return api.get<GiftList>(`/orders/${id}/gifts`);
  },
  updateGiftList(id: string, input: { giftListUrl: string; gifts: Gift[] }) {
    return api.put<GiftList>(`/orders/${id}/gifts`, input);
  },
  releaseGift(id: string, giftId: string) {
    return api.post<GiftList>(`/orders/${id}/gifts/${giftId}/release`);
  },
  generateInvite(id: string) {
    return api.post<{ path: string }>(`/orders/${id}/invite`);
  },
};
