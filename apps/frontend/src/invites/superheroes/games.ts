import type { GameThemeSlug } from './catalog';
import { partyCopy, tint } from './themeKit';
import type { SuperheroThemeConfig } from './themes';
import amongUsBackground from '@/assets/images/Mobile/Jogos/AmongUs/bg1.png';
import amongUsDesktop from '@/assets/images/Desktop/among-us/bg1.webp';
import amongUsMusic from '@/assets/music/Jogos/AmongUs/Among Us Drip Theme Song Original (Among Us Trap Remix _ Amogus Meme Music) - Leonz (youtube).mp3';
import amongUsSound from '@/assets/sound/Jogos/AmongUs/clique.mp3';
import brawlBackground from '@/assets/images/Mobile/Jogos/Brawl Stars/Brawl Stars.png';
import brawlDesktop from '@/assets/images/Desktop/brawl-stars/bg1.webp';
import brawlMusic from '@/assets/music/Jogos/Brawl Stars/(BETA) Brawl Stars OST - Menu V1 - Davide Palma (youtube).mp3';
import brawlSound from '@/assets/sound/Jogos/Brawl Stars/clique.mp3';
import crashBackground from '@/assets/images/Mobile/Jogos/bg1.png';
import crashDesktop from '@/assets/images/Desktop/crash-bandicoot/bg1.webp';
import crashMusic from '@/assets/music/Jogos/Crash Bandicoot/Crash Bandicoot 1 Theme - DingoCrash (youtube).mp3';
import crashSound from '@/assets/sound/Jogos/Crash Bandicoot/clique.mp3';
import fallGuysBackground from '@/assets/images/Mobile/Jogos/Fall Guys/Bg1.png';
import fallGuysDesktop from '@/assets/images/Desktop/fall-guys/bg1.webp';
import fallGuysMusic from '@/assets/music/Jogos/Everybody Falls/Everybody Falls (Fall Guys Theme) - Jukio Kallio (youtube).mp3';
import fallGuysSound from '@/assets/sound/Jogos/Everybody Falls/clique.mp3';
import fortniteBackground from '@/assets/images/Mobile/Jogos/Fortnite/bg1.png';
import fortniteDesktop from '@/assets/images/Desktop/fortnite/bg1.webp';
import fortniteMusic from '@/assets/music/Jogos/Fortnite/Fortnite Menu Theme (Full) - Fortnite Soundtrack [Original + Battle Royale] - Dramisk (youtube).mp3';
import fortniteSound from '@/assets/sound/Jogos/Fortnite/clique.mp3';
import freeFireBackground from '@/assets/images/Mobile/Jogos/FreeFire/bg1.png';
import freeFireDesktop from '@/assets/images/Desktop/free-fire/bg1.webp';
import freeFireMusic from '@/assets/music/Jogos/Free Fire/Free Fire Battlegrounds OST  Old Theme Song - Ryouta Kirra (youtube).mp3';
import freeFireSound from '@/assets/sound/Jogos/Free Fire/clique.mp3';
import kirbyBackground from '@/assets/images/Mobile/Jogos/Kirby/bg1.png';
import kirbyDesktop from '@/assets/images/Desktop/kirby/bg1.webp';
import kirbyMusic from '@/assets/music/Jogos/Kirby/Kirby dream land theme song - Ethan Lai (ethanol124) (youtube).mp3';
import kirbySound from '@/assets/sound/Jogos/Kirby/clique.mp3';
import luigiBackground from '@/assets/images/Mobile/Jogos/LuigiMansionPhanthon/bg1.png';
import luigiDesktop from '@/assets/images/Desktop/luigi-s-mansion/bg1.webp';
import luigiMusic from "@/assets/music/Jogos/Luigi Mansion/Luigi's Mansion 3 Main Theme - Luigi's Mansion 3 Soundtrack - Eternal (youtube).mp3";
import luigiSound from '@/assets/sound/Jogos/Luigi Mansion/clique.mp3';
import marioBackground from '@/assets/images/Mobile/Jogos/Mario/bg1.png';
import marioDesktop from '@/assets/images/Desktop/mario/bg1.webp';
import marioMusic from '@/assets/music/Jogos/Mario Bross/Super Mario Bros. Theme Song - ultragamemusic (youtube).mp3';
import marioSound from '@/assets/sound/Jogos/Mario Bross/clique.mp3';
import marioKartBackground from '@/assets/images/Mobile/Jogos/Mario Kart/bg1.png';
import marioKartDesktop from '@/assets/images/Desktop/mario-kart/bg1.webp';
import marioKartMusic from '@/assets/music/Jogos/Mario Kart/Super Mario Kart Music (SNES) - Title Screen - Rolf Cole (youtube).mp3';
import marioKartSound from '@/assets/sound/Jogos/Mario Kart/clique.mp3';
import marioWorldBackground from '@/assets/images/Mobile/Jogos/Mario World/bg1.png';
import marioWorldDesktop from '@/assets/images/Desktop/mario-world/bg1.webp';
import marioWorldMusic from '@/assets/music/Jogos/Mario World/Overworld Theme - Super Mario World - Halo2playa (youtube).mp3';
import marioWorldSound from '@/assets/sound/Jogos/Mario World/clique.mp3';
import minecraftBackground from '@/assets/images/Mobile/Jogos/Minecraft/bg1.png';
import minecraftDesktop from '@/assets/images/Desktop/minecraft/bg1.webp';
import minecraftMusic from '@/assets/music/Jogos/Minecraft/C418 - Minecraft - Minecraft Volume Alpha - SMORT (youtube).mp3';
import minecraftSound from '@/assets/sound/Jogos/Minecraft/clique.mp3';
import pacManBackground from '@/assets/images/Mobile/Jogos/PacMan/bg1.png';
import pacManDesktop from '@/assets/images/Desktop/pac-man/bg1.webp';
import pacManMusic from '@/assets/music/Jogos/Pac Man/Pac-man theme remix - By Arsenic1987 - arsenic1987 (youtube).mp3';
import pacManSound from '@/assets/sound/Jogos/Pac Man/clique.mp3';
import pokemonBackground from '@/assets/images/Mobile/Jogos/Pokémon/bg1.png';
import pokemonDesktop from '@/assets/images/Desktop/pokemon/bg1.webp';
import pokemonMusic from '@/assets/music/Jogos/Pokémon/Pokémon - 1ª Abertura  Português PT-BR_CC ⁴ᴷ⁶⁰ - AlexandreLegend (youtube).mp3';
import pokemonSound from '@/assets/sound/Jogos/Pokémon/clique.mp3';
import peachBackground from '@/assets/images/Mobile/Jogos/Princesa Peach/bg1.png';
import peachDesktop from '@/assets/images/Desktop/princesa-peach/bg1.webp';
import peachMusic from '@/assets/music/Jogos/Princesa Peach/Take Me On Mario Bros. Movie (Sondback Official) Music Vídeo - Gui Bros ツ (youtube).mp3';
import peachSound from '@/assets/sound/Jogos/Princesa Peach/clique.mp3';
import robloxBackground from '@/assets/images/Mobile/Jogos/Roblox/bg1.png';
import robloxDesktop from '@/assets/images/Desktop/roblox/bg1.webp';
import robloxMusic from '@/assets/music/Jogos/Roblox/Roblox Music - Roblox Theme Song (Old) - Matt1234509876 (youtube).mp3';
import robloxSound from '@/assets/sound/Jogos/Roblox/clique.mp3';
import sonicBackground from '@/assets/images/Mobile/Jogos/Sonic/bg1.png';
import sonicDesktop from '@/assets/images/Desktop/sonic/bg1.webp';
import sonicMusic from '@/assets/music/Jogos/Sonic/Sonic The Hedgehog OST - Green Hill Zone - Hanternos (youtube).mp3';
import sonicSound from '@/assets/sound/Jogos/Sonic/clique.mp3';
import smashBackground from '@/assets/images/Mobile/Jogos/Super Smash Bross/bg1.png';
import smashDesktop from '@/assets/images/Desktop/smash-bros/bg1.webp';
import smashMusic from '@/assets/music/Jogos/Supersmashbros/Main Theme - Super Smash Bros Brawl - Halo2playa (youtube).mp3';
import smashSound from '@/assets/sound/Jogos/Supersmashbros/clique.mp3';
import zeldaBackground from '@/assets/images/Mobile/Jogos/Zelda/bg1.png';
import zeldaDesktop from '@/assets/images/Desktop/zelda/bg1.webp';
import zeldaMusic from "@/assets/music/Jogos/Zelda/Zelda Original Soundtrack - Saria's Song (The Lost Woods) - DrSuperMarioMan6464 (youtube).mp3";
import zeldaSound from '@/assets/sound/Jogos/Zelda/clique.mp3';

export const gameThemes: Record<GameThemeSlug, SuperheroThemeConfig> = {
  'among-us': {
    slug: 'among-us', name: 'Among Us', backgroundUrl: amongUsBackground, desktopBackgroundUrl: amongUsDesktop,
    musicUrl: amongUsMusic, clickSoundUrl: amongUsSound, fontFamily: "'Among Us Invite', sans-serif",
    primary: '#c4121f', secondary: '#1c7a88', highlight: '#8ff0f4', panel: 'rgba(10, 32, 48, .78)',
    panelStrong: 'rgba(10, 32, 48, .92)', line: 'rgba(143, 240, 244, .34)',
    overlay: tint('10, 32, 48'), glow: 'rgba(60, 210, 220, .42)',
    cardRadius: '14px 30px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'galaxy',
    copy: { ...partyCopy, heroEyebrow: 'Reunião de emergência', age: (age) => `${age} anos e nenhum impostor na festa.` },
  },
  'brawl-stars': {
    slug: 'brawl-stars', name: 'Brawl Stars', backgroundUrl: brawlBackground, desktopBackgroundUrl: brawlDesktop,
    musicUrl: brawlMusic, clickSoundUrl: brawlSound, fontFamily: "'Brawl Stars Invite', sans-serif",
    primary: '#7a2be0', secondary: '#c25a04', highlight: '#ffd21a', panel: 'rgba(44, 14, 92, .78)',
    panelStrong: 'rgba(44, 14, 92, .92)', line: 'rgba(255, 210, 26, .34)',
    overlay: tint('44, 14, 92'), glow: 'rgba(150, 80, 250, .42)',
    cardRadius: '10px 26px', photoRadius: '18px', headingTracking: '.02em', backgroundPosition: 'center', visual: 'smash',
    copy: { ...partyCopy, heroEyebrow: 'Escolha o seu brawler', age: (age) => `${age} anos de pura disputa e estrelas.` },
  },
  'crash-bandicoot': {
    slug: 'crash-bandicoot', name: 'Crash Bandicoot', backgroundUrl: crashBackground, desktopBackgroundUrl: crashDesktop,
    musicUrl: crashMusic, clickSoundUrl: crashSound, fontFamily: "'Crash Bandicoot Invite', sans-serif",
    primary: '#d0600c', secondary: '#2c6a1c', highlight: '#ffc83a', panel: 'rgba(78, 30, 4, .78)',
    panelStrong: 'rgba(78, 30, 4, .92)', line: 'rgba(255, 200, 58, .34)',
    overlay: tint('78, 30, 4'), glow: 'rgba(255, 140, 40, .42)',
    cardRadius: '12px 30px', photoRadius: '22px', headingTracking: '.02em', backgroundPosition: 'center', visual: 'toon',
    copy: { ...partyCopy, heroEyebrow: 'Uma confusão na selva', age: (age) => `${age} anos girando pela ilha.` },
  },
  'fall-guys': {
    slug: 'fall-guys', name: 'Fall Guys', backgroundUrl: fallGuysBackground, desktopBackgroundUrl: fallGuysDesktop,
    musicUrl: fallGuysMusic, clickSoundUrl: fallGuysSound, fontFamily: "'Fall Guys Invite', sans-serif",
    primary: '#ee3fae', secondary: '#1c7cc8', highlight: '#fff07a', panel: 'rgba(92, 14, 92, .78)',
    panelStrong: 'rgba(92, 14, 92, .92)', line: 'rgba(255, 180, 236, .34)',
    overlay: tint('92, 14, 92'), glow: 'rgba(250, 90, 200, .42)',
    cardRadius: '46px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'dots',
    copy: { ...partyCopy, heroEyebrow: 'Tropeçar faz parte', age: (age) => `${age} anos rumo à coroa.` },
  },
  fortnite: {
    slug: 'fortnite', name: 'Fortnite', backgroundUrl: fortniteBackground, desktopBackgroundUrl: fortniteDesktop,
    musicUrl: fortniteMusic, clickSoundUrl: fortniteSound, fontFamily: "'Fortnite Invite', sans-serif",
    primary: '#4a5cf0', secondary: '#7a22c8', highlight: '#8fe4ff', panel: 'rgba(28, 18, 92, .78)',
    panelStrong: 'rgba(28, 18, 92, .92)', line: 'rgba(143, 228, 255, .34)',
    overlay: tint('28, 18, 92'), glow: 'rgba(110, 110, 255, .42)',
    cardRadius: '6px 28px', photoRadius: '16px', headingTracking: '.02em', backgroundPosition: 'center', visual: 'speed',
    copy: { ...partyCopy, heroEyebrow: 'O ônibus de batalha partiu', age: (age) => `${age} anos até a Vitória Royale.` },
  },
  'free-fire': {
    slug: 'free-fire', name: 'Free Fire', backgroundUrl: freeFireBackground, desktopBackgroundUrl: freeFireDesktop,
    musicUrl: freeFireMusic, clickSoundUrl: freeFireSound, fontFamily: "'Free Fire Invite', sans-serif",
    primary: '#d8480c', secondary: '#3c434c', highlight: '#ffc22e', panel: 'rgba(44, 14, 6, .78)',
    panelStrong: 'rgba(44, 14, 6, .92)', line: 'rgba(255, 174, 60, .34)',
    overlay: tint('44, 14, 6'), glow: 'rgba(255, 110, 30, .42)',
    cardRadius: '4px 24px', photoRadius: '10px', headingTracking: '.02em', backgroundPosition: 'center', visual: 'smash',
    copy: { ...partyCopy, heroEyebrow: 'Queda liberada', age: (age) => `${age} anos e só um pede Booyah!` },
  },
  kirby: {
    slug: 'kirby', name: 'Kirby', backgroundUrl: kirbyBackground, desktopBackgroundUrl: kirbyDesktop,
    musicUrl: kirbyMusic, clickSoundUrl: kirbySound, fontFamily: "'Kirby Invite', sans-serif",
    primary: '#f0609c', secondary: '#3a5cd0', highlight: '#ffe98a', panel: 'rgba(24, 40, 112, .78)',
    panelStrong: 'rgba(24, 40, 112, .92)', line: 'rgba(255, 190, 216, .34)',
    overlay: tint('24, 40, 112'), glow: 'rgba(255, 130, 180, .42)',
    cardRadius: '48px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'galaxy',
    copy: { ...partyCopy, heroEyebrow: 'Direto da Terra dos Sonhos', age: (age) => `${age} anos engolindo muito bolo.` },
  },
  'luigi-s-mansion': {
    slug: 'luigi-s-mansion', name: "Luigi's Mansion", backgroundUrl: luigiBackground, desktopBackgroundUrl: luigiDesktop,
    musicUrl: luigiMusic, clickSoundUrl: luigiSound, fontFamily: "'Luigis Mansion Invite', sans-serif",
    primary: '#1f7a3c', secondary: '#3c2c6c', highlight: '#b4ff7a', panel: 'rgba(6, 34, 34, .78)',
    panelStrong: 'rgba(6, 34, 34, .92)', line: 'rgba(170, 255, 140, .34)',
    overlay: tint('6, 34, 34'), glow: 'rgba(110, 230, 180, .42)',
    cardRadius: '8px 30px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'night',
    copy: { ...partyCopy, heroEyebrow: 'Uma mansão mal-assombrada', age: (age) => `${age} anos sem medo de fantasma. Ou quase.` },
  },
  'super-mario': {
    slug: 'super-mario', name: 'Super Mario', backgroundUrl: marioBackground, desktopBackgroundUrl: marioDesktop,
    musicUrl: marioMusic, clickSoundUrl: marioSound, fontFamily: "'Super Mario Invite', sans-serif",
    primary: '#d81818', secondary: '#1c58c0', highlight: '#ffd93a', panel: 'rgba(92, 12, 14, .78)',
    panelStrong: 'rgba(92, 12, 14, .92)', line: 'rgba(255, 217, 58, .34)',
    overlay: tint('92, 12, 14'), glow: 'rgba(240, 60, 50, .42)',
    cardRadius: '14px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'retro',
    copy: { ...partyCopy, heroEyebrow: 'Uma nova fase começou', age: (age) => `${age} anos e uma vida extra.` },
  },
  'mario-kart': {
    slug: 'mario-kart', name: 'Mario Kart', backgroundUrl: marioKartBackground, desktopBackgroundUrl: marioKartDesktop,
    musicUrl: marioKartMusic, clickSoundUrl: marioKartSound, fontFamily: "'Mario Kart Invite', sans-serif",
    primary: '#1c68d8', secondary: '#c81a1a', highlight: '#ffd43a', panel: 'rgba(10, 38, 92, .78)',
    panelStrong: 'rgba(10, 38, 92, .92)', line: 'rgba(255, 212, 58, .34)',
    overlay: tint('10, 38, 92'), glow: 'rgba(60, 150, 250, .42)',
    cardRadius: '10px 32px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'speed',
    copy: { ...partyCopy, heroEyebrow: 'Pilotos, aos seus lugares', age: (age) => `${age} anos na pole position.` },
  },
  'mario-world': {
    slug: 'mario-world', name: 'Mario World', backgroundUrl: marioWorldBackground, desktopBackgroundUrl: marioWorldDesktop,
    musicUrl: marioWorldMusic, clickSoundUrl: marioWorldSound, fontFamily: "'Mario World Invite', sans-serif",
    primary: '#2f9a2c', secondary: '#1c74c8', highlight: '#fff07a', panel: 'rgba(12, 62, 24, .78)',
    panelStrong: 'rgba(12, 62, 24, .92)', line: 'rgba(200, 255, 140, .34)',
    overlay: tint('12, 62, 24'), glow: 'rgba(90, 210, 90, .42)',
    cardRadius: '30px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'toon',
    copy: { ...partyCopy, heroEyebrow: 'Uma aventura na ilha dos dinossauros', age: (age) => `${age} anos correndo com o Yoshi.` },
  },
  minecraft: {
    slug: 'minecraft', name: 'Minecraft', backgroundUrl: minecraftBackground, desktopBackgroundUrl: minecraftDesktop,
    musicUrl: minecraftMusic, clickSoundUrl: minecraftSound, fontFamily: "'Minecraft Invite', sans-serif",
    primary: '#4a9a2c', secondary: '#6b4420', highlight: '#ffffa0', panel: 'rgba(26, 44, 18, .78)',
    panelStrong: 'rgba(26, 44, 18, .92)', line: 'rgba(190, 230, 140, .34)',
    overlay: tint('26, 44, 18'), glow: 'rgba(110, 200, 70, .42)',
    cardRadius: '0px', photoRadius: '0px', headingTracking: '.02em', backgroundPosition: 'center', visual: 'retro',
    copy: { ...partyCopy, heroEyebrow: 'Um novo mundo foi criado', age: (age) => `${age} anos construídos bloco por bloco.` },
  },
  'pac-man': {
    slug: 'pac-man', name: 'Pac-Man', backgroundUrl: pacManBackground, desktopBackgroundUrl: pacManDesktop,
    musicUrl: pacManMusic, clickSoundUrl: pacManSound, fontFamily: "'Pac-Man Invite', sans-serif",
    primary: '#2038f0', secondary: '#a8820a', highlight: '#ffe01a', panel: 'rgba(8, 8, 44, .78)',
    panelStrong: 'rgba(8, 8, 44, .92)', line: 'rgba(90, 124, 255, .34)',
    overlay: tint('8, 8, 44'), glow: 'rgba(80, 100, 255, .42)',
    cardRadius: '14px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'retro',
    copy: { ...partyCopy, heroEyebrow: 'Insira uma ficha', age: (age) => `${age} anos, próxima fase!` },
  },
  pokemon: {
    slug: 'pokemon', name: 'Pokémon', backgroundUrl: pokemonBackground, desktopBackgroundUrl: pokemonDesktop,
    musicUrl: pokemonMusic, clickSoundUrl: pokemonSound, fontFamily: "'Pokémon Invite', sans-serif",
    primary: '#2f6cd0', secondary: '#c81c1c', highlight: '#ffe01a', panel: 'rgba(14, 40, 98, .78)',
    panelStrong: 'rgba(14, 40, 98, .92)', line: 'rgba(255, 224, 26, .34)',
    overlay: tint('14, 40, 98'), glow: 'rgba(70, 150, 250, .42)',
    cardRadius: '28px 12px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'toon',
    copy: { ...partyCopy, heroEyebrow: 'Um convite selvagem apareceu', age: (age) => `${age} anos e temos que pegar o bolo!` },
  },
  'princesa-peach': {
    slug: 'princesa-peach', name: 'Princesa Peach', backgroundUrl: peachBackground, desktopBackgroundUrl: peachDesktop,
    musicUrl: peachMusic, clickSoundUrl: peachSound, fontFamily: "'Princesa Peach Invite', sans-serif",
    primary: '#f05a9e', secondary: '#a8165e', highlight: '#ffe08a', panel: 'rgba(116, 22, 72, .78)',
    panelStrong: 'rgba(116, 22, 72, .92)', line: 'rgba(255, 200, 224, .34)',
    overlay: tint('116, 22, 72'), glow: 'rgba(255, 130, 185, .42)',
    cardRadius: '44px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'toon',
    copy: { ...partyCopy, heroEyebrow: 'Um convite do Reino do Cogumelo', age: (age) => `${age} anos de realeza e diversão.` },
  },
  roblox: {
    slug: 'roblox', name: 'Roblox', backgroundUrl: robloxBackground, desktopBackgroundUrl: robloxDesktop,
    musicUrl: robloxMusic, clickSoundUrl: robloxSound, fontFamily: "'Roblox Invite', sans-serif",
    primary: '#d8261c', secondary: '#1c8a34', highlight: '#ffffff', panel: 'rgba(24, 26, 60, .78)',
    panelStrong: 'rgba(24, 26, 60, .92)', line: 'rgba(210, 216, 236, .34)',
    overlay: tint('24, 26, 60'), glow: 'rgba(120, 130, 240, .42)',
    cardRadius: '4px', photoRadius: '6px', headingTracking: '.02em', backgroundPosition: 'center', visual: 'tech',
    copy: { ...partyCopy, heroEyebrow: 'Entre no servidor da festa', age: (age) => `${age} anos criando novos mundos.` },
  },
  sonic: {
    slug: 'sonic', name: 'Sonic', backgroundUrl: sonicBackground, desktopBackgroundUrl: sonicDesktop,
    musicUrl: sonicMusic, clickSoundUrl: sonicSound, fontFamily: "'Sonic Invite', sans-serif",
    primary: '#1458e0', secondary: '#b0141c', highlight: '#ffe95a', panel: 'rgba(8, 34, 104, .78)',
    panelStrong: 'rgba(8, 34, 104, .92)', line: 'rgba(255, 233, 90, .34)',
    overlay: tint('8, 34, 104'), glow: 'rgba(60, 140, 255, .42)',
    cardRadius: '10px 34px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'speed',
    copy: { ...partyCopy, heroEyebrow: 'Mais rápido que o som', age: (age) => `${age} anos em velocidade máxima.` },
  },
  'smash-bros': {
    slug: 'smash-bros', name: 'Super Smash Bros.', backgroundUrl: smashBackground, desktopBackgroundUrl: smashDesktop,
    musicUrl: smashMusic, clickSoundUrl: smashSound, fontFamily: "'Super Smash Bros Invite', sans-serif",
    primary: '#d8281a', secondary: '#2c2c6c', highlight: '#ffd45a', panel: 'rgba(58, 10, 22, .78)',
    panelStrong: 'rgba(58, 10, 22, .92)', line: 'rgba(255, 212, 90, .34)',
    overlay: tint('58, 10, 22'), glow: 'rgba(255, 110, 50, .42)',
    cardRadius: '4px 24px', photoRadius: '8px', headingTracking: '.02em', backgroundPosition: 'center', visual: 'smash',
    copy: { ...partyCopy, heroEyebrow: 'Um novo desafiante chegou', age: (age) => `${age} anos prontos para a arena.` },
  },
  zelda: {
    slug: 'zelda', name: 'Zelda', backgroundUrl: zeldaBackground, desktopBackgroundUrl: zeldaDesktop,
    musicUrl: zeldaMusic, clickSoundUrl: zeldaSound, fontFamily: "'Zelda Invite', sans-serif",
    primary: '#1a7a48', secondary: '#7a5a10', highlight: '#f4d26a', panel: 'rgba(8, 44, 34, .78)',
    panelStrong: 'rgba(8, 44, 34, .92)', line: 'rgba(244, 210, 106, .34)',
    overlay: tint('8, 44, 34'), glow: 'rgba(90, 200, 140, .42)',
    cardRadius: '6px 26px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'amazon',
    copy: { ...partyCopy, heroEyebrow: 'O reino de Hyrule chama você', age: (age) => `${age} anos de coragem, sabedoria e poder.` },
  },
};
