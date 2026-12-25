/** Mensagem da API quando existe; senão, um texto que o cliente entenda. */
export function getErrorMessage(error: unknown, fallback: string): string {
  const data = (error as { response?: { data?: { message?: string | string[] } } })?.response?.data;
  const message = Array.isArray(data?.message) ? data?.message.join('. ') : data?.message;

  return message && !/^(internal server error|not found)$/i.test(message) ? message : fallback;
}
