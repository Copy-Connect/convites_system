import { defineStore } from 'pinia';
import { AuthService } from '@/services/AuthService';

type User = { id: string; name: string | null; email: string };

function readStoredUser(): User | null {
  try {
    return JSON.parse(localStorage.getItem('user') || 'null');
  } catch {
    return null;
  }
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('jwt') || '',
    user: readStoredUser(),
  }),
  getters: {
    isAuthenticated: (s) => !!s.token,
    firstName: (s) => s.user?.name?.trim().split(/\s+/)[0] || '',
  },
  actions: {
    async login(email: string, password: string) {
      const { token, user } = await AuthService.login(email, password);
      this.token = token;
      this.user = user;
      localStorage.setItem('jwt', token);
      localStorage.setItem('user', JSON.stringify(user));
    },
    logout() {
      this.token = '';
      this.user = null;
      localStorage.removeItem('jwt');
      localStorage.removeItem('user');
    },
  },
});
