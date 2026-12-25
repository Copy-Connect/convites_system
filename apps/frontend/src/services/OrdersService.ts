import { ApiClient } from './ApiClient';
import type { Order, OrderRsvp } from '@/models/Order';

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
      | 'inviteImageUrl'
      | 'themeSlug'
      | 'giftIdeas'
      | 'possibleGuests'
    >,
  ) {
    return api.post<Order>('/orders', input);
  },
  get(id: string) {
    return api.get<Order>(`/orders/${id}`);
  },
  listRsvps(id: string) {
    return api.get<OrderRsvp[]>(`/orders/${id}/rsvps`);
  },
  generateInvite(id: string) {
    return api.post<{ path: string }>(`/orders/${id}/invite`);
  },
};
