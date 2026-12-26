import { existsSync } from 'fs';
import { join } from 'path';

// Precisa ser o primeiro import do main.ts: alguns módulos leem process.env ao serem carregados.
// Variáveis já definidas no servidor têm prioridade sobre o arquivo.
const file = [join(__dirname, '.env'), join(__dirname, '..', '.env')].find(existsSync);

if (file) {
  process.loadEnvFile(file);
}

const isProduction = process.env.NODE_ENV === 'production';

/** Lista tudo o que falta de uma vez, para a pessoa não descobrir um erro por tentativa. */
function checkEnvironment() {
  if (!isProduction) {
    return;
  }

  const problems: string[] = [];
  if ((process.env.JWT_SECRET?.trim().length ?? 0) < 32) {
    problems.push('JWT_SECRET: coloque um texto aleatório com pelo menos 32 caracteres');
  }
  if (!process.env.BASE_URL?.trim().startsWith('https://')) {
    problems.push('BASE_URL: coloque o endereço do site, começando com https://');
  }
  if (!process.env.DATABASE_URL?.trim() && !(process.env.DB_NAME && process.env.DB_USER && process.env.DB_PASSWORD)) {
    problems.push('Banco de dados: preencha DB_NAME, DB_USER e DB_PASSWORD');
  }

  if (problems.length) {
    console.error(`O servidor não iniciou. Corrija as variáveis de ambiente:\n- ${problems.join('\n- ')}`);
    process.exit(1);
  }
}

checkEnvironment();

export function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET?.trim();
  if (secret) {
    return secret;
  }

  if (isProduction) {
    throw new Error('JWT_SECRET não foi preenchido');
  }

  return 'dev-secret-change-me';
}

/** Endereço público, sem barra no fim. Vem da configuração, e não do pedido, que pode ser forjado. */
export function getSiteUrl(): string {
  return (process.env.BASE_URL?.trim() || 'http://localhost:5173').replace(/\/+$/, '');
}

/** Caixa que envia os e-mails do site; nulo quando ainda não foi configurada. */
export function getMailConfig() {
  const user = process.env.SMTP_USER?.trim();
  const password = process.env.SMTP_PASSWORD;
  if (!user || !password) {
    return null;
  }

  return {
    host: process.env.SMTP_HOST?.trim() || 'smtp.hostinger.com',
    port: Number(process.env.SMTP_PORT) || 465,
    user,
    password,
  };
}

/** Com o envio de e-mails ligado, a equipe também precisa provar que o e-mail é dela. */
export function isAdmin(user: { email: string; emailVerifiedAt: Date | null }): boolean {
  return isAdminEmail(user.email) && (!getMailConfig() || user.emailVerifiedAt !== null);
}

/** Contas que respondem os pedidos de tema (ADMIN_EMAILS, separadas por vírgula). */
export function isAdminEmail(email: string): boolean {
  return (process.env.ADMIN_EMAILS ?? '')
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean)
    .includes(email.toLowerCase());
}

/** Aceita DATABASE_URL ou DB_NAME, DB_USER e DB_PASSWORD, que dispensam escapar símbolos da senha. */
export function getDatabaseConfig() {
  const { DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD } = process.env;
  const parts =
    DB_NAME && DB_USER
      ? { host: DB_HOST || '127.0.0.1', port: Number(DB_PORT) || 3306, user: DB_USER, password: DB_PASSWORD, database: DB_NAME }
      : parseDatabaseUrl(process.env.DATABASE_URL?.trim());

  // Na Hostinger, "localhost" vira IPv6 e o MySQL recusa a conexão.
  return { ...parts, host: parts.host === 'localhost' ? '127.0.0.1' : parts.host };
}

function parseDatabaseUrl(value?: string) {
  let url: URL;
  try {
    url = new URL(value ?? '');
  } catch {
    throw new Error('DATABASE_URL ausente ou inválida. Exemplo: mysql://usuario:senha@127.0.0.1:3306/banco');
  }

  return {
    host: url.hostname,
    port: Number(url.port) || 3306,
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: decodeURIComponent(url.pathname.slice(1)),
  };
}
