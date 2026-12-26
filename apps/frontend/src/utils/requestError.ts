import { isAxiosError } from 'axios';

/** Mensagem da API quando existe; senão, um texto que o cliente entenda. */
export function getErrorMessage(error: unknown, fallback: string): string {
  const data = (error as { response?: { data?: { message?: string | string[] } } })?.response?.data;
  const message = Array.isArray(data?.message) ? data?.message.join('. ') : data?.message;

  return message && !/^(internal server error|not found)$/i.test(message) ? message : fallback;
}

/** O PagBank recusou o e-mail da conta, por exemplo por ser o mesmo de quem recebe. */
export function isPayerEmailRefused(error: unknown): boolean {
  return isAxiosError(error) && error.response?.data?.code === 'PAYER_EMAIL_REFUSED';
}

/** A senha está certa, mas falta abrir o link enviado por e-mail. Falha no envio conta como erro comum. */
export function isEmailNotConfirmed(error: unknown): boolean {
  const data = isAxiosError(error) ? error.response?.data : null;
  return data?.code === 'EMAIL_NOT_CONFIRMED' && data.sent === true;
}
