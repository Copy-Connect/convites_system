/** Depois do login, só volta para páginas do próprio site. */
export function getSafeRedirect(value: unknown): string {
  return typeof value === 'string' && /^\/(?![/\\])/.test(value) ? value : '/inicio';
}
