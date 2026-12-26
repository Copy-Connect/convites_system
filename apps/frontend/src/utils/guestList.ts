import type { OrderRsvp } from '@/models/Order';

/** Até esta idade a pessoa conta como criança, como no Estatuto da Criança e do Adolescente. */
export const CHILD_MAX_AGE = 11;

const byName = (a: OrderRsvp, b: OrderRsvp) => a.name.localeCompare(b.name, 'pt-BR');
const isChild = ({ age }: OrderRsvp) => age !== null && age <= CHILD_MAX_AGE;
const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

export function formatAge(age: number | null) {
  return age === null ? '' : plural(age, 'ano', 'anos');
}

export function summarizeGuests(guests: OrderRsvp[]) {
  const going = guests.filter(({ attending }) => attending).sort(byName);
  const children = going.filter(isChild).length;

  return {
    going,
    notGoing: guests.filter(({ attending }) => !attending).sort(byName),
    children,
    adults: going.length - children,
  };
}

export function describeTotals({ going, children, adults }: ReturnType<typeof summarizeGuests>) {
  return `${plural(going.length, 'pessoa vai', 'pessoas vão')}: ${plural(children, 'criança', 'crianças')} (até ${CHILD_MAX_AGE} anos) e ${adults} com ${CHILD_MAX_AGE + 1} anos ou mais`;
}

/** Texto para colar em uma conversa. */
export function buildGuestText(title: string, guests: OrderRsvp[]) {
  const summary = summarizeGuests(guests);
  const lines = (list: OrderRsvp[]) =>
    list.map(({ name, age }, index) => `${index + 1}. ${name}${age === null ? '' : ` (${formatAge(age)})`}`);

  return [
    `*${title}*`,
    describeTotals(summary),
    ...(summary.going.length ? ['', '*Vão*', ...lines(summary.going)] : []),
    ...(summary.notGoing.length ? ['', '*Não poderão ir*', ...lines(summary.notGoing)] : []),
  ].join('\n');
}

/** Planilha com ponto e vírgula e acentos, como o Excel em português espera. */
export function buildGuestCsv(guests: OrderRsvp[]) {
  const { going, notGoing } = summarizeGuests(guests);
  const rows = [...going, ...notGoing].map(({ name, age, attending }) => [name, String(age ?? ''), attending ? 'Vai' : 'Não vai']);
  return `\uFEFF${[['Nome', 'Idade', 'Resposta'], ...rows].map((row) => row.map(toCell).join(';')).join('\r\n')}\r\n`;
}

// O nome é digitado por qualquer convidado: a planilha não pode executá-lo como fórmula.
function toCell(value: string) {
  const safe = /^\s*[=+\-@]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}
