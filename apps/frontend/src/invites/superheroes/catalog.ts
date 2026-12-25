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

export const disneyThemeOptions = [
  { slug: 'a-pequena-sereia', name: 'A Pequena Sereia' },
  { slug: 'a-bela-e-a-fera', name: 'A Bela e a Fera' },
  { slug: 'aladdin', name: 'Aladdin' },
  { slug: 'branca-de-neve', name: 'Branca de Neve' },
  { slug: 'buzz-lightyear', name: 'Buzz Lightyear' },
  { slug: 'carros', name: 'Carros' },
  { slug: 'cinderela', name: 'Cinderela' },
  { slug: 'divertida-mente', name: 'Divertida Mente' },
  { slug: 'encanto', name: 'Encanto' },
  { slug: 'frozen', name: 'Frozen' },
  { slug: 'mickey', name: 'Mickey' },
  { slug: 'minnie', name: 'Minnie' },
  { slug: 'moana', name: 'Moana' },
  { slug: 'pateta', name: 'Pateta' },
  { slug: 'pato-donald', name: 'Pato Donald' },
  { slug: 'rapunzel', name: 'Rapunzel' },
  { slug: 'o-rei-leao', name: 'O Rei Leão' },
  { slug: 'stitch', name: 'Stitch' },
  { slug: 'toy-story', name: 'Toy Story' },
  { slug: 'woody', name: 'Woody' },
] as const;

export const animeThemeOptions = [
  { slug: 'beyblade', name: 'Beyblade' },
  { slug: 'demon-slayer', name: 'Demon Slayer' },
  { slug: 'digimon', name: 'Digimon' },
  { slug: 'dragon-ball-z', name: 'Dragon Ball Z' },
  { slug: 'hello-kitty', name: 'Hello Kitty' },
  { slug: 'jujutsu-kaisen', name: 'Jujutsu Kaisen' },
  { slug: 'kuromi', name: 'Kuromi' },
  { slug: 'my-melody', name: 'My Melody' },
  { slug: 'my-hero-academia', name: 'My Hero Academia' },
  { slug: 'naruto', name: 'Naruto' },
  { slug: 'one-piece', name: 'One Piece' },
  { slug: 'sailor-moon', name: 'Sailor Moon' },
  { slug: 'totoro', name: 'Totoro' },
  { slug: 'yu-gi-oh', name: 'Yu-Gi-Oh!' },
  { slug: 'one-punch-man', name: 'One Punch Man' },
] as const;

export const gameThemeOptions = [
  { slug: 'among-us', name: 'Among Us' },
  { slug: 'brawl-stars', name: 'Brawl Stars' },
  { slug: 'crash-bandicoot', name: 'Crash Bandicoot' },
  { slug: 'fall-guys', name: 'Fall Guys' },
  { slug: 'fortnite', name: 'Fortnite' },
  { slug: 'free-fire', name: 'Free Fire' },
  { slug: 'kirby', name: 'Kirby' },
  { slug: 'luigi-s-mansion', name: "Luigi's Mansion" },
  { slug: 'super-mario', name: 'Super Mario' },
  { slug: 'mario-kart', name: 'Mario Kart' },
  { slug: 'mario-world', name: 'Mario World' },
  { slug: 'minecraft', name: 'Minecraft' },
  { slug: 'pac-man', name: 'Pac-Man' },
  { slug: 'pokemon', name: 'Pokémon' },
  { slug: 'princesa-peach', name: 'Princesa Peach' },
  { slug: 'roblox', name: 'Roblox' },
  { slug: 'sonic', name: 'Sonic' },
  { slug: 'smash-bros', name: 'Super Smash Bros.' },
  { slug: 'zelda', name: 'Zelda' },
] as const;

/** Grupos na ordem em que aparecem para quem escolhe o tema. */
export const themeGroups = [
  { id: 'herois', label: 'Super-heróis', themes: heroThemeOptions },
  { id: 'desenhos', label: 'Desenhos', themes: cartoonThemeOptions },
  { id: 'disney', label: 'Disney', themes: disneyThemeOptions },
  { id: 'animes', label: 'Animes', themes: animeThemeOptions },
  { id: 'jogos', label: 'Jogos', themes: gameThemeOptions },
] as const;

/** Todos os temas, de todos os grupos. */
export const superheroThemeOptions = [
  ...heroThemeOptions,
  ...cartoonThemeOptions,
  ...disneyThemeOptions,
  ...animeThemeOptions,
  ...gameThemeOptions,
] as const;

export type HeroThemeSlug = (typeof heroThemeOptions)[number]['slug'];
export type CartoonThemeSlug = (typeof cartoonThemeOptions)[number]['slug'];
export type DisneyThemeSlug = (typeof disneyThemeOptions)[number]['slug'];
export type AnimeThemeSlug = (typeof animeThemeOptions)[number]['slug'];
export type GameThemeSlug = (typeof gameThemeOptions)[number]['slug'];

export type SuperheroThemeSlug = (typeof superheroThemeOptions)[number]['slug'];

export const defaultSuperheroThemeSlug: SuperheroThemeSlug = 'homem-aranha';

export function isSuperheroThemeSlug(value?: string | null): value is SuperheroThemeSlug {
  return superheroThemeOptions.some((theme) => theme.slug === value);
}
