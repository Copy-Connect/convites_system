import { ApiClient } from './ApiClient';

const api = new ApiClient();

export type ThemeRequestStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'AVAILABLE';

export type ThemeRequest = {
  id: string;
  theme: string;
  details: string;
  phone: string;
  partyDate: string;
  status: ThemeRequestStatus;
  answer: string;
  decidedAt: string | null;
  createdAt: string;
};

/** Visão da equipe: inclui quem pediu. */
export type CustomerThemeRequest = ThemeRequest & { user: { name: string | null; email: string } };

export const ThemeRequestsService = {
  list() {
    return api.get<ThemeRequest[]>('/theme-requests');
  },
  create(input: Pick<ThemeRequest, 'theme' | 'details' | 'phone' | 'partyDate'>) {
    return api.post<ThemeRequest>('/theme-requests', input);
  },
  listAll() {
    return api.get<CustomerThemeRequest[]>('/theme-requests/all');
  },
  answer(id: string, input: Pick<ThemeRequest, 'status' | 'answer'>) {
    return api.put<CustomerThemeRequest>(`/theme-requests/${id}`, input);
  },
};
