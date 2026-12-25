import { getSuperheroTheme } from '@/invites/superheroes/themes';

const byName = (files: Record<string, string>) =>
  Object.fromEntries(
    Object.entries(files).map(([path, url]) => [path.split('/').pop()!.replace('.webp', ''), url]),
  );

/** Figurinhas de personagens que decoram o site. */
export const stickers = byName(
  import.meta.glob<string>('@/assets/stickers/*.webp', { eager: true, query: '?url', import: 'default' }),
);

const previews = byName(
  import.meta.glob<string>('@/assets/images/previews/*.webp', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
);

/** Versão leve do fundo do tema, para miniaturas e prévias. */
export function getThemePreview(slug?: string | null) {
  return previews[getSuperheroTheme(slug).slug];
}
