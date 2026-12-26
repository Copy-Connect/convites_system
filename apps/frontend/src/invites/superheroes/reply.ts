/** O que este aparelho já respondeu, para a pessoa não confirmar duas vezes ao abrir o link de novo. */
export type InviteReply = { going: string[]; notGoing: string[] };

const key = (slug: string) => `resposta:${slug}`;
const names = (value: unknown): string[] => (Array.isArray(value) ? value.filter((name) => typeof name === 'string') : []);

export function readReply(slug?: string): InviteReply {
  try {
    const saved = slug ? JSON.parse(localStorage.getItem(key(slug)) || '{}') : {};
    return { going: names(saved?.going), notGoing: names(saved?.notGoing) };
  } catch {
    return { going: [], notGoing: [] };
  }
}

export function saveReply(slug: string, reply: InviteReply) {
  try {
    localStorage.setItem(key(slug), JSON.stringify(reply));
  } catch {
    // Sem armazenamento, a resposta vale igual; só não aparece ao abrir o link de novo.
  }
}

export function joinNames(list: string[]): string {
  return list.length > 1 ? `${list.slice(0, -1).join(', ')} e ${list[list.length - 1]}` : list[0] ?? '';
}
