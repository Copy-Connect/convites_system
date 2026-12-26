import type { Request, Response } from 'express';

export const SESSION_DAYS = 7;

const production = process.env.NODE_ENV === 'production';
// O prefixo __Host- faz o navegador recusar o cookie fora deste endereço ou sem https.
const COOKIE_NAME = production ? '__Host-sessao' : 'sessao';
const OPTIONS = { httpOnly: true, secure: production, sameSite: 'lax', path: '/' } as const;

/** A sessão fica em um cookie que o JavaScript da página não consegue ler. */
export function setSessionCookie(response: Response, token: string) {
  response.cookie(COOKIE_NAME, token, { ...OPTIONS, maxAge: SESSION_DAYS * 24 * 60 * 60 * 1000 });
}

export function clearSessionCookie(response: Response) {
  response.clearCookie(COOKIE_NAME, OPTIONS);
}

export function readSessionCookie(request: Request): string | undefined {
  const prefix = `${COOKIE_NAME}=`;
  return request.headers.cookie
    ?.split(';')
    .map((item) => item.trim())
    .find((item) => item.startsWith(prefix))
    ?.slice(prefix.length);
}
