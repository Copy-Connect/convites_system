import type { AnimeThemeSlug } from './catalog';
import { partyCopy, tint } from './themeKit';
import type { SuperheroThemeConfig } from './themes';
import beybladeBackground from '@/assets/images/Mobile/Animes/BeyBlade/bg1.webp';
import beybladeDesktop from '@/assets/images/Desktop/beyblade/bg1.webp';
import beybladeMusic from '@/assets/music/Animes/Beyblade/Abertura Beyblade.mp3';
import beybladeSound from '@/assets/sound/Animes/BlayBlade/Firefly_audio_Create_a_one-second_effect_showing_an_object_colli_variation2.wav';
import demonSlayerBackground from '@/assets/images/Mobile/Animes/Demon Slayer/bg1.webp';
import demonSlayerDesktop from '@/assets/images/Desktop/demon-slayer/bg1.webp';
import demonSlayerMusic from '@/assets/music/Animes/Demon Slayer/Demon Slayer _ OP _ _Gurenge_ by LiSA HD.mp3';
import demonSlayerSound from '@/assets/sound/Animes/DemonSlayer/Firefly_audio_Create_a_1-second_effect_featuring_the_start_and_e_variation2.wav';
import digimonBackground from '@/assets/images/Mobile/Animes/Digimon/bg1.webp';
import digimonDesktop from '@/assets/images/Desktop/digimon/bg1.webp';
import digimonMusic from '@/assets/music/Animes/Digimon/Butter Fly Digimon Adventure opening HD _ Abertura de Digimon 01.mp3';
import digimonSound from '@/assets/sound/Animes/Digimon/Firefly_audio_Create_a_1-second_effect_with_a_high-tech_start_an_variation4.wav';
import dragonBallBackground from '@/assets/images/Mobile/Animes/DragonBallZ/bg1.webp';
import dragonBallDesktop from '@/assets/images/Desktop/dragon-ball-z/bg1.webp';
import dragonBallMusic from '@/assets/music/Animes/Dragon Ball Z/Dragon Ball Z - 1ª Abertura _ Português PT-BRCC ⁴ᴷ⁶⁰.mp3';
import dragonBallSound from '@/assets/sound/Animes/DragonBallZ/Firefly_audio_Create_a_fast_energy_transformation_effect_lasting_variation4.wav';
import helloKittyBackground from '@/assets/images/Mobile/Animes/HelloKitty/bg1.webp';
import helloKittyDesktop from '@/assets/images/Desktop/hello-kitty/bg1.webp';
import helloKittySound from '@/assets/sound/Animes/Hello Kitty/clique.mp3';
import jujutsuBackground from '@/assets/images/Mobile/Animes/Jujutsu Kaisen/bg1.webp';
import jujutsuDesktop from '@/assets/images/Desktop/jujutsu-kaisen/bg1.webp';
import jujutsuMusic from '@/assets/music/Animes/Jujutsu Kaisen/JUJUTSU KAISEN - Opening _ Kaikai Kitan.mp3';
import jujutsuSound from '@/assets/sound/Animes/Jujutsu Kaisen/Firefly_audio_Create_a_cursed_energy_effect_lasting_exactly_1_se_variation3.wav';
import kuromiBackground from '@/assets/images/Mobile/Animes/Kuromi/bg1.webp';
import kuromiDesktop from '@/assets/images/Desktop/kuromi/bg1.webp';
import kuromiMusic from '@/assets/music/Animes/Kuromi/Hello Kitty & Amigos_ Aventuras Super Fofas - Abertura 1.mp3';
import kuromiSound from '@/assets/sound/Animes/Kuromi/Firefly_audio_Create_a_cute_and_mischievous_visual_effect_lastin_variation4.wav';
import myMelodyBackground from '@/assets/images/Mobile/Animes/MyMelody/bg1.webp';
import myMelodyDesktop from '@/assets/images/Desktop/my-melody/bg1.webp';
import myMelodyMusic from '@/assets/music/Animes/My Melody/Onegai My Melody OP (English Sub).mp3';
import myMelodySound from '@/assets/sound/Animes/My Melody/Firefly_audio_Create_a_visual_transition_lasting_exactly_1_secon_variation2.wav';
import myHeroBackground from '@/assets/images/Mobile/Animes/MyheroAcademi/bg1.webp';
import myHeroDesktop from '@/assets/images/Desktop/my-hero-academia/bg1.webp';
import myHeroMusic from '@/assets/music/Animes/My Hero Academia/My Hero Academia Opening 1 _ The Day.mp3';
import myHeroSound from '@/assets/sound/Animes/My Hero Academy/Firefly_audio_Create_a_heroic_power_effect_lasting_exactly_1_sec_variation4.wav';
import narutoBackground from '@/assets/images/Mobile/Animes/Naruto/bg1.webp';
import narutoDesktop from '@/assets/images/Desktop/naruto/bg1.webp';
import narutoMusic from '@/assets/music/Animes/Naruto/Naruto Shippuden - Opening 3 _ Blue Bird.mp3';
import narutoSound from '@/assets/sound/Animes/Naruto/Firefly_audio_Create_an_audiovisual_transition_lasting_exactly_1_variation1.wav';
import onePieceBackground from '@/assets/images/Mobile/Animes/OnePiece/bg1.webp';
import onePieceDesktop from '@/assets/images/Desktop/one-piece/bg1.webp';
import onePieceMusic from '@/assets/music/Animes/One Piece/Opening Theme _ We Are! _ Hiroshi Kitadani.mp3';
import onePieceSound from '@/assets/sound/Animes/OnePiece/Firefly_audio_Create_an_audiovisual_transition_lasting_exactly_1_variation4.wav';
import sailorMoonBackground from '@/assets/images/Mobile/Animes/Salor moon/bg1.webp';
import sailorMoonDesktop from '@/assets/images/Desktop/sailor-moon/bg1.webp';
import sailorMoonMusic from '@/assets/music/Animes/Sailor Moon/Sailor Moon OP 1 ~ Classic - 1080p HD.mp3';
import sailorMoonSound from '@/assets/sound/Animes/SailorMoon/Firefly_audio_Create_an_audiovisual_transition_lasting_exactly_1_variation3.wav';
import totoroBackground from '@/assets/images/Mobile/Animes/Totoro/bg1.webp';
import totoroDesktop from '@/assets/images/Desktop/totoro/bg1.webp';
import totoroMusic from '@/assets/music/Animes/Totoro/My Neighbor Totoro Lyrics ( Tonari no Totoro ) __ Sub English.mp3';
import totoroSound from '@/assets/sound/Animes/Totoro/Firefly_audio_Create_an_audiovisual_transition_lasting_exactly_1_variation4.wav';
import yugiohBackground from '@/assets/images/Mobile/Animes/Yugioh/bg1.webp';
import yugiohDesktop from '@/assets/images/Desktop/yu-gi-oh/bg1.webp';
import yugiohMusic from '@/assets/music/Animes/Yu-Gi-Oh/Yu-Gi-Oh! Duel Monsters Season 1, Version 2 Opening Theme.mp3';
import yugiohSound from '@/assets/sound/Animes/YuGiOH/Firefly_audio_Create_an_audiovisual_transition_lasting_exactly_1_variation3.wav';
import onePunchBackground from '@/assets/images/Mobile/Animes/One Punch Man/bg1.webp';
import onePunchDesktop from '@/assets/images/Desktop/one-punch-man/bg1.webp';
import onePunchMusic from '@/assets/music/Animes/One Punch Man/One Punch Man - Official Opening - The Hero!! Set Fire to the Furious Fist.mp3';
import onePunchSound from '@/assets/sound/Animes/OnePunchMan/Firefly_audio_Create_an_audiovisual_transition_lasting_exactly_1_variation4.wav';

export const animeThemes: Record<AnimeThemeSlug, SuperheroThemeConfig> = {
  beyblade: {
    slug: 'beyblade', name: 'Beyblade', backgroundUrl: beybladeBackground, desktopBackgroundUrl: beybladeDesktop,
    musicUrl: beybladeMusic, clickSoundUrl: beybladeSound, fontFamily: "'Beyblade Invite', sans-serif",
    primary: '#1f62dc', secondary: '#b0141c', highlight: '#9fe6ff', panel: 'rgba(8, 26, 78, .78)',
    panelStrong: 'rgba(8, 26, 78, .92)', line: 'rgba(159, 230, 255, .34)',
    overlay: tint('8, 26, 78'), glow: 'rgba(60, 130, 250, .42)',
    cardRadius: '8px 30px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'speed',
    copy: { ...partyCopy, heroEyebrow: 'Três, dois, um', age: (age) => `${age} anos girando sem parar.` },
  },
  'demon-slayer': {
    slug: 'demon-slayer', name: 'Demon Slayer', backgroundUrl: demonSlayerBackground, desktopBackgroundUrl: demonSlayerDesktop,
    musicUrl: demonSlayerMusic, clickSoundUrl: demonSlayerSound, fontFamily: "'Demon Slayer Invite', sans-serif",
    primary: '#0f7a5c', secondary: '#8a1c14', highlight: '#8fe4ff', panel: 'rgba(4, 34, 28, .78)',
    panelStrong: 'rgba(4, 34, 28, .92)', line: 'rgba(143, 228, 255, .34)',
    overlay: tint('4, 34, 28'), glow: 'rgba(40, 170, 200, .42)',
    cardRadius: '6px 28px', photoRadius: '12px', headingTracking: '.02em', backgroundPosition: 'center', visual: 'thunder',
    copy: { ...partyCopy, heroEyebrow: 'O esquadrão convoca você', age: (age) => `${age} anos de respiração total.` },
  },
  digimon: {
    slug: 'digimon', name: 'Digimon', backgroundUrl: digimonBackground, desktopBackgroundUrl: digimonDesktop,
    musicUrl: digimonMusic, clickSoundUrl: digimonSound, fontFamily: "'Digimon Invite', sans-serif",
    primary: '#f0700f', secondary: '#1c5cb0', highlight: '#ffe88a', panel: 'rgba(92, 32, 4, .78)',
    panelStrong: 'rgba(92, 32, 4, .92)', line: 'rgba(255, 232, 138, .34)',
    overlay: tint('92, 32, 4'), glow: 'rgba(255, 140, 40, .42)',
    cardRadius: '10px 28px', photoRadius: '22px', headingTracking: '.02em', backgroundPosition: 'center', visual: 'tech',
    copy: { ...partyCopy, heroEyebrow: 'Um portal digital se abriu', age: (age) => `${age} anos prontos para evoluir.` },
  },
  'dragon-ball-z': {
    slug: 'dragon-ball-z', name: 'Dragon Ball Z', backgroundUrl: dragonBallBackground, desktopBackgroundUrl: dragonBallDesktop,
    musicUrl: dragonBallMusic, clickSoundUrl: dragonBallSound, fontFamily: "'Dragon Ball Z Invite', sans-serif",
    primary: '#ee6a10', secondary: '#1450b0', highlight: '#ffe14a', panel: 'rgba(12, 32, 88, .78)',
    panelStrong: 'rgba(12, 32, 88, .92)', line: 'rgba(255, 214, 74, .34)',
    overlay: tint('12, 32, 88'), glow: 'rgba(80, 190, 255, .42)',
    cardRadius: '14px 34px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'comic',
    copy: { ...partyCopy, heroEyebrow: 'As esferas foram reunidas', age: (age) => `${age} anos e o poder é de mais de 8 mil!` },
  },
  'hello-kitty': {
    slug: 'hello-kitty', name: 'Hello Kitty', backgroundUrl: helloKittyBackground, desktopBackgroundUrl: helloKittyDesktop,
    musicUrl: kuromiMusic, clickSoundUrl: helloKittySound, fontFamily: "'Hello Kitty Invite', sans-serif",
    primary: '#ee4a80', secondary: '#b0142c', highlight: '#ffd6e4', panel: 'rgba(122, 20, 60, .78)',
    panelStrong: 'rgba(122, 20, 60, .92)', line: 'rgba(255, 196, 214, .34)',
    overlay: tint('122, 20, 60'), glow: 'rgba(250, 110, 160, .42)',
    cardRadius: '44px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'dots',
    copy: { ...partyCopy, heroEyebrow: 'Um convite cheio de carinho', age: (age) => `${age} anos de doçura e amizade.` },
  },
  'jujutsu-kaisen': {
    slug: 'jujutsu-kaisen', name: 'Jujutsu Kaisen', backgroundUrl: jujutsuBackground, desktopBackgroundUrl: jujutsuDesktop,
    musicUrl: jujutsuMusic, clickSoundUrl: jujutsuSound, fontFamily: "'Jujutsu Kaisen Invite', sans-serif",
    primary: '#4a2ca0', secondary: '#8a0f1c', highlight: '#c8b4ff', panel: 'rgba(16, 8, 44, .78)',
    panelStrong: 'rgba(16, 8, 44, .92)', line: 'rgba(160, 130, 255, .34)',
    overlay: tint('16, 8, 44'), glow: 'rgba(110, 80, 240, .42)',
    cardRadius: '4px 28px', photoRadius: '10px', headingTracking: '.02em', backgroundPosition: 'center', visual: 'noir',
    copy: { ...partyCopy, heroEyebrow: 'Expansão de domínio', age: (age) => `${age} anos de pura energia.` },
  },
  kuromi: {
    slug: 'kuromi', name: 'Kuromi', backgroundUrl: kuromiBackground, desktopBackgroundUrl: kuromiDesktop,
    musicUrl: kuromiMusic, clickSoundUrl: kuromiSound, fontFamily: "'Kuromi Invite', sans-serif",
    primary: '#8a3fd0', secondary: '#3a1c54', highlight: '#ffb4e2', panel: 'rgba(46, 14, 76, .78)',
    panelStrong: 'rgba(46, 14, 76, .92)', line: 'rgba(255, 180, 226, .34)',
    overlay: tint('46, 14, 76'), glow: 'rgba(180, 110, 240, .42)',
    cardRadius: '40px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'dots',
    copy: { ...partyCopy, heroEyebrow: 'Fofa, mas muito travessa', age: (age) => `${age} anos de doces travessuras.` },
  },
  'my-melody': {
    slug: 'my-melody', name: 'My Melody', backgroundUrl: myMelodyBackground, desktopBackgroundUrl: myMelodyDesktop,
    musicUrl: myMelodyMusic, clickSoundUrl: myMelodySound, fontFamily: "'My Melody Invite', sans-serif",
    primary: '#ea6aa4', secondary: '#a63a72', highlight: '#ffe0ee', panel: 'rgba(122, 32, 82, .78)',
    panelStrong: 'rgba(122, 32, 82, .92)', line: 'rgba(255, 206, 228, .34)',
    overlay: tint('122, 32, 82'), glow: 'rgba(250, 140, 190, .42)',
    cardRadius: '44px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'dots',
    copy: { ...partyCopy, heroEyebrow: 'Um jardim de amigos', age: (age) => `${age} anos de sonhos cor-de-rosa.` },
  },
  'my-hero-academia': {
    slug: 'my-hero-academia', name: 'My Hero Academia', backgroundUrl: myHeroBackground, desktopBackgroundUrl: myHeroDesktop,
    musicUrl: myHeroMusic, clickSoundUrl: myHeroSound, fontFamily: "'My Hero Academia Invite', sans-serif",
    primary: '#0c8a60', secondary: '#a8141e', highlight: '#fff36b', panel: 'rgba(4, 46, 38, .78)',
    panelStrong: 'rgba(4, 46, 38, .92)', line: 'rgba(141, 255, 203, .34)',
    overlay: tint('4, 46, 38'), glow: 'rgba(40, 210, 140, .42)',
    cardRadius: '4px 26px', photoRadius: '14px', headingTracking: '.02em', backgroundPosition: 'center', visual: 'comic',
    copy: { ...partyCopy, heroEyebrow: 'A turma dos heróis chama você', age: (age) => `${age} anos indo além, plus ultra!` },
  },
  naruto: {
    slug: 'naruto', name: 'Naruto', backgroundUrl: narutoBackground, desktopBackgroundUrl: narutoDesktop,
    musicUrl: narutoMusic, clickSoundUrl: narutoSound, fontFamily: "'Naruto Invite', sans-serif",
    primary: '#ee7410', secondary: '#1e3a78', highlight: '#ffcf5a', panel: 'rgba(84, 32, 6, .78)',
    panelStrong: 'rgba(84, 32, 6, .92)', line: 'rgba(255, 190, 90, .34)',
    overlay: tint('84, 32, 6'), glow: 'rgba(255, 140, 40, .42)',
    cardRadius: '8px 32px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'thunder',
    copy: { ...partyCopy, heroEyebrow: 'Missão da Vila da Folha', age: (age) => `${age} anos no caminho para ser Hokage.` },
  },
  'one-piece': {
    slug: 'one-piece', name: 'One Piece', backgroundUrl: onePieceBackground, desktopBackgroundUrl: onePieceDesktop,
    musicUrl: onePieceMusic, clickSoundUrl: onePieceSound, fontFamily: "'One Piece Invite', sans-serif",
    primary: '#c81a1a', secondary: '#1c5c9c', highlight: '#ffd45a', panel: 'rgba(82, 14, 10, .78)',
    panelStrong: 'rgba(82, 14, 10, .92)', line: 'rgba(255, 212, 90, .34)',
    overlay: tint('82, 14, 10'), glow: 'rgba(240, 80, 50, .42)',
    cardRadius: '10px 30px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'ocean',
    copy: { ...partyCopy, heroEyebrow: 'A tripulação está completa', age: (age) => `${age} anos em busca do maior tesouro.` },
  },
  'sailor-moon': {
    slug: 'sailor-moon', name: 'Sailor Moon', backgroundUrl: sailorMoonBackground, desktopBackgroundUrl: sailorMoonDesktop,
    musicUrl: sailorMoonMusic, clickSoundUrl: sailorMoonSound, fontFamily: "'Sailor Moon Invite', sans-serif",
    primary: '#c84a9c', secondary: '#3c3cb8', highlight: '#fff0a0', panel: 'rgba(44, 22, 98, .78)',
    panelStrong: 'rgba(44, 22, 98, .92)', line: 'rgba(255, 226, 150, .34)',
    overlay: tint('44, 22, 98'), glow: 'rgba(255, 130, 200, .42)',
    cardRadius: '42px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'galaxy',
    copy: { ...partyCopy, heroEyebrow: 'Pelo poder do prisma lunar', age: (age) => `${age} anos brilhando sob o luar.` },
  },
  totoro: {
    slug: 'totoro', name: 'Totoro', backgroundUrl: totoroBackground, desktopBackgroundUrl: totoroDesktop,
    musicUrl: totoroMusic, clickSoundUrl: totoroSound, fontFamily: "'Totoro Invite', sans-serif",
    primary: '#3f8f3a', secondary: '#7a4c1c', highlight: '#e8ffb0', panel: 'rgba(18, 58, 28, .78)',
    panelStrong: 'rgba(18, 58, 28, .92)', line: 'rgba(200, 240, 150, .34)',
    overlay: tint('18, 58, 28'), glow: 'rgba(120, 200, 90, .42)',
    cardRadius: '34px 16px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'toon',
    copy: { ...partyCopy, heroEyebrow: 'Um encontro na floresta', age: (age) => `${age} anos de encanto e natureza.` },
  },
  'yu-gi-oh': {
    slug: 'yu-gi-oh', name: 'Yu-Gi-Oh!', backgroundUrl: yugiohBackground, desktopBackgroundUrl: yugiohDesktop,
    musicUrl: yugiohMusic, clickSoundUrl: yugiohSound, fontFamily: "'Yu-Gi-Oh Invite', sans-serif",
    primary: '#5a32b0', secondary: '#8a5a10', highlight: '#f7c62e', panel: 'rgba(28, 12, 72, .78)',
    panelStrong: 'rgba(28, 12, 72, .92)', line: 'rgba(247, 198, 46, .34)',
    overlay: tint('28, 12, 72'), glow: 'rgba(130, 90, 230, .42)',
    cardRadius: '4px', photoRadius: '8px', headingTracking: '.02em', backgroundPosition: 'center', visual: 'amazon',
    copy: { ...partyCopy, heroEyebrow: 'É hora do duelo', age: (age) => `${age} anos com o coração das cartas.` },
  },
  'one-punch-man': {
    slug: 'one-punch-man', name: 'One Punch Man', backgroundUrl: onePunchBackground, desktopBackgroundUrl: onePunchDesktop,
    musicUrl: onePunchMusic, clickSoundUrl: onePunchSound, fontFamily: "'One Punch Man Invite', sans-serif",
    primary: '#d8a008', secondary: '#a8121c', highlight: '#ffe14a', panel: 'rgba(66, 30, 4, .78)',
    panelStrong: 'rgba(66, 30, 4, .92)', line: 'rgba(255, 225, 74, .34)',
    overlay: tint('66, 30, 4'), glow: 'rgba(255, 200, 40, .42)',
    cardRadius: '6px 28px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'comic',
    copy: { ...partyCopy, heroEyebrow: 'Um herói por diversão', age: (age) => `${age} anos resolvidos com um soco só.` },
  },
};
