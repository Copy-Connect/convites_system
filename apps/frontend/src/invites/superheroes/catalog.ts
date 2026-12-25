export const heroThemeOptions = [
  { slug: 'aquaman', name: 'Aquaman' },
  { slug: 'aranhaverso', name: 'Aranhaverso' },
  { slug: 'batman', name: 'Batman' },
  { slug: 'capitao-america', name: 'Capitão América' },
  { slug: 'flash', name: 'Flash' },
  { slug: 'guardioes-da-galaxia', name: 'Guardiões da Galáxia' },
  { slug: 'homem-de-ferro', name: 'Homem de Ferro' },
  { slug: 'homem-aranha', name: 'Homem-Aranha' },
  { slug: 'hulk', name: 'Hulk' },
  { slug: 'jovens-titans', name: 'Jovens Titãs' },
  { slug: 'ladybug', name: 'Ladybug' },
  { slug: 'liga-da-justica', name: 'Liga da Justiça' },
  { slug: 'miles-morales', name: 'Miles Morales' },
  { slug: 'mulher-maravilha', name: 'Mulher-Maravilha' },
  { slug: 'os-incriveis', name: 'Os Incríveis' },
  { slug: 'pantera-negra', name: 'Pantera Negra' },
  { slug: 'pj-masks', name: 'PJ Masks' },
  { slug: 'superman', name: 'Superman' },
  { slug: 'thor', name: 'Thor' },
  { slug: 'vingadores', name: 'Vingadores' },
] as const;

export const cartoonThemeOptions = [
  { slug: 'bluey', name: 'Bluey' },
  { slug: 'bob-esponja', name: 'Bob Esponja' },
  { slug: 'galinha-pintadinha', name: 'Galinha Pintadinha' },
  { slug: 'minions', name: 'Minions' },
  { slug: 'mundo-bita', name: 'Mundo Bita' },
  { slug: 'patrulha-canina', name: 'Patrulha Canina' },
  { slug: 'peppa-pig', name: 'Peppa Pig' },
  { slug: 'scooby-doo', name: 'Scooby-Doo' },
  { slug: 'turma-da-monica', name: 'Turma da Mônica' },
] as const;

/** Grupos na ordem em que aparecem para quem escolhe o tema. */
export const themeGroups = [
  { id: 'herois', label: 'Super-heróis', themes: heroThemeOptions },
  { id: 'desenhos', label: 'Desenhos', themes: cartoonThemeOptions },
] as const;

/** Todos os temas, de todos os grupos. */
export const superheroThemeOptions = [...heroThemeOptions, ...cartoonThemeOptions] as const;

export type HeroThemeSlug = (typeof heroThemeOptions)[number]['slug'];
export type CartoonThemeSlug = (typeof cartoonThemeOptions)[number]['slug'];

export type SuperheroThemeSlug = (typeof superheroThemeOptions)[number]['slug'];

export const defaultSuperheroThemeSlug: SuperheroThemeSlug = 'homem-aranha';

export function isSuperheroThemeSlug(value?: string | null): value is SuperheroThemeSlug {
  return superheroThemeOptions.some((theme) => theme.slug === value);
}
