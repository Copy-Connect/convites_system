import { ApiClient } from './ApiClient';

const api = new ApiClient();

export type User = { id: string; name: string | null; email: string; isAdmin: boolean };

export const AuthService = {
  login(email: string, password: string) {
    return api.post<{ user: User }>('/auth/login', { email, password });
  },
  logout() {
    return api.post<void>('/auth/logout');
  },
  me() {
    return api.get<{ user: User }>('/auth/me');
  },
  register(name: string, email: string, password: string) {
    return api.post<{ user: User; needsConfirmation: boolean }>('/auth/register', { name, email, password });
  },
  resendConfirmation(email: string) {
    return api.post<void>('/auth/email/resend', { email });
  },
  confirmEmail(token: string) {
    return api.post<void>('/auth/email/confirm', { token });
  },
  requestRecovery(email: string) {
    return api.post<void>('/auth/recovery', { email });
  },
  resetPassword(token: string, password: string) {
    return api.post<{ user: User }>('/auth/recovery/reset', { token, password });
  },
  changePassword(currentPassword: string, newPassword: string) {
    return api.put<{ changed: boolean }>('/auth/password', { currentPassword, newPassword });
  },
};
