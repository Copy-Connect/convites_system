import { defineStore } from 'pinia';
import { AuthService, type User } from '@/services/AuthService';

// Guarda só o nome e o e-mail para montar a tela. Quem dá acesso é o cookie da sessão, conferido no servidor.
const STORAGE_KEY = 'user';

function readStoredUser(): User | null {
  try {
    // Versões anteriores guardavam o acesso aqui.
    localStorage.removeItem('jwt');
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
  } catch {
    return null;
  }
}

export const useAuthStore = defineStore('auth', {
  state: () => ({ user: readStoredUser() }),
  getters: {
    isAuthenticated: (s) => !!s.user,
    firstName: (s) => s.user?.name?.trim().split(/\s+/)[0] || '',
  },
  actions: {
    async login(email: string, password: string) {
      this.setUser((await AuthService.login(email, password)).user);
    },
    async refresh() {
      this.setUser((await AuthService.me()).user);
    },
    async logout() {
      await AuthService.logout();
      this.setUser(null);
    },
    setUser(user: User | null) {
      this.user = user;
      if (user) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    },
  },
});
