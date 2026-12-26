import { isAxiosError } from 'axios';

/** Mensagem da API quando existe; senão, um texto que o cliente entenda. */
export function getErrorMessage(error: unknown, fallback: string): string {
  const data = (error as { response?: { data?: { message?: string | string[] } } })?.response?.data;
  const message = Array.isArray(data?.message) ? data?.message.join('. ') : data?.message;

  return message && !/^(internal server error|not found)$/i.test(message) ? message : fallback;
}

/** A senha está certa, mas falta abrir o link enviado por e-mail. Falha no envio conta como erro comum. */
export function isEmailNotConfirmed(error: unknown): boolean {
  const data = isAxiosError(error) ? error.response?.data : null;
  return data?.code === 'EMAIL_NOT_CONFIRMED' && data.sent === true;
}
