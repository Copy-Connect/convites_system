import axios, { isAxiosError } from 'axios';

let onSessionExpired: (() => void) | undefined;

/** Avisa o app quando o servidor não reconhece mais a sessão. */
export function setSessionExpiredHandler(handler: () => void) {
  onSessionExpired = handler;
}

export class ApiClient {
  // A sessão vai sozinha, em um cookie que o JavaScript não lê.
  private client = axios.create({ baseURL: '/api' });

  constructor() {
    this.client.interceptors.response.use(undefined, (error) => {
      if (isAxiosError(error) && error.response?.status === 401 && error.config?.url !== '/auth/login') {
        onSessionExpired?.();
      }
      return Promise.reject(error);
    });
  }

  get<T>(url: string, params?: any) { return this.client.get<T>(url, { params }).then((r) => r.data); }
  post<T>(url: string, data?: any) { return this.client.post<T>(url, data).then((r) => r.data); }
  put<T>(url: string, data?: any) { return this.client.put<T>(url, data).then((r) => r.data); }
  del<T>(url: string) { return this.client.delete<T>(url).then((r) => r.data); }
}
