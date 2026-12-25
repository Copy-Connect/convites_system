import type { DisneyThemeSlug } from './catalog';
import { partyCopy, tint } from './themeKit';
import type { SuperheroThemeConfig } from './themes';
import sereiaBackground from '@/assets/images/Mobile/Disney/A Pequena Sereia/bg1.png';
import sereiaDesktop from '@/assets/images/Desktop/a-pequena-sereia/bg1.webp';
import sereiaMusic from '@/assets/music/Disney/Pequena Sereia/Músicas Principais - A Pequena Sereia - Alan Menken (youtube).mp3';
import sereiaSound from '@/assets/sound/Disney/Pequena Sereia/Firefly_audio___PORTUGUÊS___Som_curto_e_delicado_de_pequenas_bol_variation2.wav';
import belaBackground from '@/assets/images/Mobile/Disney/A bela e a Fera/bg1.png';
import belaDesktop from '@/assets/images/Desktop/a-bela-e-a-fera/bg1.webp';
import belaMusic from '@/assets/music/Disney/Bela e a Fera/Beauty and the Beast (From Beauty and the Beast - Official Video).mp3';
import belaSound from '@/assets/sound/Disney/Bela e a Fera/Firefly_audio_Create_a_simple,_delicate,_and_melodic_audiovisual_variation1.wav';
import aladdinBackground from '@/assets/images/Mobile/Disney/Aladdin/bg1.png';
import aladdinDesktop from '@/assets/images/Desktop/aladdin/bg1.webp';
import aladdinMusic from '@/assets/music/Disney/Aladdin/A Noite Da Arábia (2019).mp3';
import aladdinSound from '@/assets/sound/Disney/Aladdin/Firefly_audio_Short_Middle_Eastern_flute_sting,_metallic_chimes,_variation4.wav';
import brancaBackground from '@/assets/images/Mobile/Disney/Branca de Neve/bg1.png';
import brancaDesktop from '@/assets/images/Desktop/branca-de-neve/bg1.webp';
import brancaMusic from '@/assets/music/Disney/Branca de Neve/O Sonho que eu Sonhei (Reprise).mp3';
import brancaSound from '@/assets/sound/Disney/Branca de Neve/Firefly_audio_A_soft,_crisp_bite_into_a_fresh_apple,_with_a_natu_variation2.wav';
import buzzBackground from '@/assets/images/Mobile/Disney/BuzzLightyear/bg1.png';
import buzzDesktop from '@/assets/images/Desktop/buzz-lightyear/bg1.webp';
import buzzMusic from '@/assets/music/Disney/Buzz Lightyear/Buzz Lightyear Main Theme - ImplantedWheel7 (youtube).mp3';
import buzzSound from '@/assets/sound/Disney/Buzz Lightyear/Firefly_audio_A_short_futuristic_space-suit_activation_sound,_wi_variation1.wav';
import carrosBackground from '@/assets/images/Mobile/Disney/Carros/bg1.png';
import carrosDesktop from '@/assets/images/Desktop/carros/bg1.webp';
import carrosMusic from '@/assets/music/Disney/Carros/Real Gone by Sheryl Crow - from the Cars Soundtrack - HIGH QUALITY AUDIO - rigz7 (youtube).mp3';
import carrosSound from '@/assets/sound/Disney/Carros/Firefly_audio_Two_short,_cheerful_car_horn_honks_played_in_quick_variation2.wav';
import cinderelaBackground from '@/assets/images/Mobile/Disney/Cinderela/Cinderela.png';
import cinderelaDesktop from '@/assets/images/Desktop/cinderela/bg1.webp';
import cinderelaMusic from '@/assets/music/Disney/Cinderella/Ilene Woods, Mike Douglas - So This Is Love (From _Cinderella_).mp3';
import cinderelaSound from '@/assets/sound/Disney/Cinderella/Firefly_audio_A_delicate_magical_sparkle_sound_with_tiny_crystal_variation2.wav';
import divertidaBackground from '@/assets/images/Mobile/Disney/DivertidaMente/bg1.png';
import divertidaDesktop from '@/assets/images/Desktop/divertida-mente/bg1.webp';
import divertidaMusic from '@/assets/music/Disney/Divertidamente/Divertida mente 2 - Música (Completa _ Original).mp3';
import divertidaSound from '@/assets/sound/Disney/Divertidamente/Firefly_audio_A_short,_high-pitched,_spontaneous_giggle_from_a_h_variation3.wav';
import encantoBackground from '@/assets/images/Mobile/Disney/Encanto/bg1.png';
import encantoDesktop from '@/assets/images/Desktop/encanto/bg1.webp';
import encantoMusic from '@/assets/music/Disney/Encanto/Mari Evangelista, Márcia Fernandes, Elenco de Encanto - Família Madrigal (De Encanto) - DisneyMusicBRVEVO (youtube).mp3';
import encantoSound from '@/assets/sound/Disney/Encanto/Firefly_audio_Two_cheerful_rhythmic_hand_claps,_accompanied_by_a_variation2.wav';
import frozenBackground from '@/assets/images/Mobile/Disney/Frozen/bg1.png';
import frozenDesktop from '@/assets/images/Desktop/frozen/bg1.webp';
import frozenMusic from '@/assets/music/Disney/Frozen/Idina Menzel - Let It Go (From Frozen_Sing-Along) - DisneyMusicVEVO (youtube).mp3';
import frozenSound from '@/assets/sound/Disney/Frozen/Firefly_audio_A_short,_delicate_sound_of_ice_forming_quickly,_wi_variation3.wav';
import mickeyBackground from '@/assets/images/Mobile/Disney/Mikey/Mickey.png';
import mickeyDesktop from '@/assets/images/Desktop/mickey/bg1.webp';
import mickeyMusic from '@/assets/music/Disney/Mikey Mouse/Mickey Mouse Clubhouse Theme (From Mickey Mouse Clubhouse_Soundtrack Version) - They Might Be Giants (For Kids) (youtube).mp3';
import mickeySound from '@/assets/sound/Disney/Mikey/Firefly_audio_A_short,_high-pitched,_cheerful,_and_playful_“ha-h_variation3.wav';
import minnieBackground from '@/assets/images/Mobile/Disney/Minnie/Bg1.png';
import minnieDesktop from '@/assets/images/Desktop/minnie/bg1.webp';
import minnieMusic from "@/assets/music/Disney/Minnie Mouse/Official Theme Song 🎶  Music Video  Minnie's Bow-Toons Camp Minnie 🏕🎀   disneyjr_ - Disney Jr. (youtube).mp3";
import minnieSound from '@/assets/sound/Disney/Minnie/Firefly_audio_A_short,_high-pitched,_delicate,_and_cheerful_“hee_variation1.wav';
import moanaBackground from '@/assets/images/Mobile/Disney/Moana/Moana.png';
import moanaDesktop from '@/assets/images/Desktop/moana/bg1.webp';
import moanaMusic from "@/assets/music/Disney/Moana/Auli'i Cravalho - How Far I'll Go (from Moana_Official Video) - DisneyMusicVEVO (youtube).mp3";
import moanaSound from '@/assets/sound/Disney/Moana/Firefly_audio_A_short,_natural_sound_of_a_small_ocean_wave_gentl_variation4.wav';
import patetaBackground from '@/assets/images/Mobile/Disney/Pateta/Pateta.png';
import patetaDesktop from '@/assets/images/Desktop/pateta/bg1.webp';
import patetaMusic from "@/assets/music/Disney/Pateta/Goofy's Cartoon Theme 1 - ScreenBlaster13 (youtube).mp3";
import patetaSound from '@/assets/sound/Disney/Pateta/risada-do-pateta-goofy-risadas-famosas-youtube_zwPSiJPS.mp3';
import donaldBackground from '@/assets/images/Mobile/Disney/Pato Donald/bg1.png';
import donaldDesktop from '@/assets/images/Desktop/pato-donald/bg1.webp';
import donaldMusic from '@/assets/music/Disney/Pato Donald/No One But Donald Duck (Remastered) - Donald Duck Opening - Elditter ♪ (youtube).mp3';
import donaldSound from '@/assets/sound/Disney/Pato Donald/donald-duck-makes-noises-nintega-dario-youtube_yGxoXENh (1).mp3';
import rapunzelBackground from '@/assets/images/Mobile/Disney/Rapunzel/bg1.png';
import rapunzelDesktop from '@/assets/images/Desktop/rapunzel/bg1.webp';
import rapunzelMusic from '@/assets/music/Disney/Rapunzel/Mandy Moore, Zachary Levi - I See the Light (From _Tangled_Sing-Along).mp3';
import rapunzelSound from '@/assets/sound/Disney/Rapunzel/Firefly_audio_A_short_and_delicate_golden_magical_sparkle_sound,_variation4.wav';
import reiLeaoBackground from '@/assets/images/Mobile/Disney/Rei Leão/bg1.png';
import reiLeaoDesktop from '@/assets/images/Desktop/o-rei-leao/bg1.webp';
import reiLeaoMusic from '@/assets/music/Disney/Rei Leão/O Rei Leão O Ciclo da Vida - Walt Disney Studios BR (youtube).mp3';
import reiLeaoSound from '@/assets/sound/Disney/ReiLeão/Firefly_audio_A_short,_deep,_and_powerful_roar_from_an_adult_lio_variation1.wav';
import stitchBackground from '@/assets/images/Mobile/Disney/Stich/bg1.png';
import stitchDesktop from '@/assets/images/Desktop/stitch/bg1.webp';
import stitchMusic from '@/assets/music/Disney/Lilo & Stitch/Lilo & Stitch The Series Theme Song 🎶  disneychannelanimation - Disney Channel Animation (youtube).mp3';
import stitchSound from '@/assets/sound/Disney/Lilo Stich/Firefly_audio_A_short,_cheerful,_and_gentle_Hawaiian_ukulele_str_variation4.wav';
import toyStoryBackground from '@/assets/images/Mobile/Disney/ToyStory/bg1.png';
import toyStoryDesktop from '@/assets/images/Desktop/toy-story/bg1.webp';
import toyStoryMusic from "@/assets/music/Disney/Toy Story/Randy Newman - You've Got a Friend in Me (From Toy Story) - DisneyMusicVEVO (youtube).mp3";
import toyStorySound from '@/assets/sound/Disney/ToyStory/Firefly_audio_A_short_and_playful_toy_activation_sound,_with_a_c_variation4.wav';
import woodyBackground from '@/assets/images/Mobile/Disney/Woody/bg1.png';
import woodyDesktop from '@/assets/images/Desktop/woody/bg1.webp';
import woodyMusic from "@/assets/music/Disney/Woody/Toy Story 2 soundtrack - 01. Woody's Roundup - TheMrSoundtracker (youtube).mp3";
import woodySound from '@/assets/sound/Disney/Woody/Firefly_audio_A_short_and_playful_toy_activation_sound,_with_a_c_variation4.wav';

export const disneyThemes: Record<DisneyThemeSlug, SuperheroThemeConfig> = {
  'a-pequena-sereia': {
    slug: 'a-pequena-sereia', name: 'A Pequena Sereia', backgroundUrl: sereiaBackground, desktopBackgroundUrl: sereiaDesktop,
    musicUrl: sereiaMusic, clickSoundUrl: sereiaSound, fontFamily: "'A Pequena Sereia Invite', sans-serif",
    primary: '#12a095', secondary: '#6a3fa8', highlight: '#ffc6e6', panel: 'rgba(3, 62, 72, .78)',
    panelStrong: 'rgba(3, 62, 72, .92)', line: 'rgba(140, 240, 226, .34)',
    overlay: tint('3, 62, 72'), glow: 'rgba(40, 205, 190, .42)',
    cardRadius: '40px 14px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'ocean',
    copy: { ...partyCopy, heroEyebrow: 'Um mundo ideal no fundo do mar', age: (age) => `${age} anos de um mergulho encantado.` },
  },
  'a-bela-e-a-fera': {
    slug: 'a-bela-e-a-fera', name: 'A Bela e a Fera', backgroundUrl: belaBackground, desktopBackgroundUrl: belaDesktop,
    musicUrl: belaMusic, clickSoundUrl: belaSound, fontFamily: "'A Bela e a Fera Invite', sans-serif",
    primary: '#2f56b8', secondary: '#8a5a10', highlight: '#f4c64a', panel: 'rgba(14, 24, 68, .78)',
    panelStrong: 'rgba(14, 24, 68, .92)', line: 'rgba(244, 198, 74, .34)',
    overlay: tint('14, 24, 68'), glow: 'rgba(244, 198, 74, .42)',
    cardRadius: '28px 6px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'amazon',
    copy: { ...partyCopy, heroEyebrow: 'Um conto tão antigo quanto o tempo', age: (age) => `${age} anos de um conto de fadas.` },
  },
  aladdin: {
    slug: 'aladdin', name: 'Aladdin', backgroundUrl: aladdinBackground, desktopBackgroundUrl: aladdinDesktop,
    musicUrl: aladdinMusic, clickSoundUrl: aladdinSound, fontFamily: "'Aladdin Invite', sans-serif",
    primary: '#8a2bc0', secondary: '#c2570c', highlight: '#ffc52e', panel: 'rgba(48, 12, 84, .78)',
    panelStrong: 'rgba(48, 12, 84, .92)', line: 'rgba(255, 197, 46, .34)',
    overlay: tint('48, 12, 84'), glow: 'rgba(180, 60, 220, .42)',
    cardRadius: '34px 10px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'amazon',
    copy: { ...partyCopy, heroEyebrow: 'Uma noite nas arábias', age: (age) => `${age} anos e três desejos para realizar.` },
  },
  'branca-de-neve': {
    slug: 'branca-de-neve', name: 'Branca de Neve', backgroundUrl: brancaBackground, desktopBackgroundUrl: brancaDesktop,
    musicUrl: brancaMusic, clickSoundUrl: brancaSound, fontFamily: "'Branca de Neve Invite', sans-serif",
    primary: '#1f49a8', secondary: '#b0142c', highlight: '#ffd53a', panel: 'rgba(14, 36, 84, .78)',
    panelStrong: 'rgba(14, 36, 84, .92)', line: 'rgba(255, 224, 120, .34)',
    overlay: tint('14, 36, 84'), glow: 'rgba(225, 60, 80, .42)',
    cardRadius: '26px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'toon',
    copy: { ...partyCopy, heroEyebrow: 'Era uma vez, na floresta', age: (age) => `${age} anos da mais bela de todas as festas.` },
  },
  'buzz-lightyear': {
    slug: 'buzz-lightyear', name: 'Buzz Lightyear', backgroundUrl: buzzBackground, desktopBackgroundUrl: buzzDesktop,
    musicUrl: buzzMusic, clickSoundUrl: buzzSound, fontFamily: "'Buzz Lightyear Invite', sans-serif",
    primary: '#6a35c0', secondary: '#3a8a10', highlight: '#a4f04a', panel: 'rgba(36, 16, 84, .78)',
    panelStrong: 'rgba(36, 16, 84, .92)', line: 'rgba(164, 240, 74, .34)',
    overlay: tint('36, 16, 84'), glow: 'rgba(130, 80, 230, .42)',
    cardRadius: '10px 30px', photoRadius: '24px', headingTracking: '.02em', backgroundPosition: 'center', visual: 'tech',
    copy: { ...partyCopy, heroEyebrow: 'Comando Estelar na escuta', age: (age) => `${age} anos, ao infinito e além!` },
  },
  carros: {
    slug: 'carros', name: 'Carros', backgroundUrl: carrosBackground, desktopBackgroundUrl: carrosDesktop,
    musicUrl: carrosMusic, clickSoundUrl: carrosSound, fontFamily: "'Carros Invite', sans-serif",
    primary: '#d8140f', secondary: '#7a3a06', highlight: '#ffc21a', panel: 'rgba(74, 14, 10, .78)',
    panelStrong: 'rgba(74, 14, 10, .92)', line: 'rgba(255, 194, 26, .34)',
    overlay: tint('74, 14, 10'), glow: 'rgba(240, 70, 40, .42)',
    cardRadius: '8px 34px', photoRadius: '20px', headingTracking: '.02em', backgroundPosition: 'center', visual: 'speed',
    copy: { ...partyCopy, heroEyebrow: 'Direto de Radiator Springs', age: (age) => `${age} anos acelerando na pista.` },
  },
  cinderela: {
    slug: 'cinderela', name: 'Cinderela', backgroundUrl: cinderelaBackground, desktopBackgroundUrl: cinderelaDesktop,
    musicUrl: cinderelaMusic, clickSoundUrl: cinderelaSound, fontFamily: "'Cinderela Invite', sans-serif",
    primary: '#4a8fdc', secondary: '#2f4f9c', highlight: '#dff2ff', panel: 'rgba(22, 48, 104, .78)',
    panelStrong: 'rgba(22, 48, 104, .92)', line: 'rgba(200, 228, 255, .34)',
    overlay: tint('22, 48, 104'), glow: 'rgba(130, 190, 255, .42)',
    cardRadius: '40px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'toon',
    copy: { ...partyCopy, heroEyebrow: 'Antes da meia-noite', age: (age) => `${age} anos de sonhos que viram realidade.` },
  },
  'divertida-mente': {
    slug: 'divertida-mente', name: 'Divertida Mente', backgroundUrl: divertidaBackground, desktopBackgroundUrl: divertidaDesktop,
    musicUrl: divertidaMusic, clickSoundUrl: divertidaSound, fontFamily: "'Divertida Mente Invite', sans-serif",
    primary: '#6a35c8', secondary: '#1c6fc0', highlight: '#ffe22e', panel: 'rgba(38, 14, 96, .78)',
    panelStrong: 'rgba(38, 14, 96, .92)', line: 'rgba(255, 226, 46, .34)',
    overlay: tint('38, 14, 96'), glow: 'rgba(140, 90, 240, .42)',
    cardRadius: '44px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'dots',
    copy: { ...partyCopy, heroEyebrow: 'Todas as emoções reunidas', age: (age) => `${age} anos de memórias felizes.` },
  },
  encanto: {
    slug: 'encanto', name: 'Encanto', backgroundUrl: encantoBackground, desktopBackgroundUrl: encantoDesktop,
    musicUrl: encantoMusic, clickSoundUrl: encantoSound, fontFamily: "'Encanto Invite', sans-serif",
    primary: '#0d8f94', secondary: '#b8325c', highlight: '#ffcf3d', panel: 'rgba(6, 60, 74, .78)',
    panelStrong: 'rgba(6, 60, 74, .92)', line: 'rgba(255, 207, 61, .34)',
    overlay: tint('6, 60, 74'), glow: 'rgba(34, 184, 176, .42)',
    cardRadius: '30px 12px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'toon',
    copy: { ...partyCopy, heroEyebrow: 'A casita abriu as portas', age: (age) => `${age} anos de magia em família.` },
  },
  frozen: {
    slug: 'frozen', name: 'Frozen', backgroundUrl: frozenBackground, desktopBackgroundUrl: frozenDesktop,
    musicUrl: frozenMusic, clickSoundUrl: frozenSound, fontFamily: "'Frozen Invite', sans-serif",
    primary: '#2f86d0', secondary: '#2a3f94', highlight: '#bfeaff', panel: 'rgba(16, 48, 108, .78)',
    panelStrong: 'rgba(16, 48, 108, .92)', line: 'rgba(190, 234, 255, .34)',
    overlay: tint('16, 48, 108'), glow: 'rgba(120, 205, 255, .42)',
    cardRadius: '6px 34px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'toon',
    copy: { ...partyCopy, heroEyebrow: 'Uma aventura congelante', age: (age) => `${age} anos de uma festa que aquece o coração.` },
  },
  mickey: {
    slug: 'mickey', name: 'Mickey', backgroundUrl: mickeyBackground, desktopBackgroundUrl: mickeyDesktop,
    musicUrl: mickeyMusic, clickSoundUrl: mickeySound, fontFamily: "'Mickey Invite', sans-serif",
    primary: '#d81a1a', secondary: '#17171c', highlight: '#ffd52e', panel: 'rgba(96, 12, 16, .78)',
    panelStrong: 'rgba(96, 12, 16, .92)', line: 'rgba(255, 213, 46, .34)',
    overlay: tint('96, 12, 16'), glow: 'rgba(235, 50, 50, .42)',
    cardRadius: '44px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'dots',
    copy: { ...partyCopy, heroEyebrow: 'A turma toda está aqui', age: (age) => `${age} anos de muita diversão com a turma.` },
  },
  minnie: {
    slug: 'minnie', name: 'Minnie', backgroundUrl: minnieBackground, desktopBackgroundUrl: minnieDesktop,
    musicUrl: minnieMusic, clickSoundUrl: minnieSound, fontFamily: "'Minnie Invite', sans-serif",
    primary: '#e2458a', secondary: '#8c1a58', highlight: '#ffd1e6', panel: 'rgba(116, 20, 70, .78)',
    panelStrong: 'rgba(116, 20, 70, .92)', line: 'rgba(255, 190, 220, .34)',
    overlay: tint('116, 20, 70'), glow: 'rgba(250, 90, 160, .42)',
    cardRadius: '44px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'dots',
    copy: { ...partyCopy, heroEyebrow: 'Laços, brilho e bolinhas', age: (age) => `${age} anos de muito charme.` },
  },
  moana: {
    slug: 'moana', name: 'Moana', backgroundUrl: moanaBackground, desktopBackgroundUrl: moanaDesktop,
    musicUrl: moanaMusic, clickSoundUrl: moanaSound, fontFamily: "'Moana Invite', sans-serif",
    primary: '#0e92b8', secondary: '#8a4a14', highlight: '#ffcf6b', panel: 'rgba(4, 58, 82, .78)',
    panelStrong: 'rgba(4, 58, 82, .92)', line: 'rgba(140, 235, 240, .34)',
    overlay: tint('4, 58, 82'), glow: 'rgba(30, 190, 210, .42)',
    cardRadius: '30px 10px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'ocean',
    copy: { ...partyCopy, heroEyebrow: 'O oceano chamou você', age: (age) => `${age} anos navegando além do horizonte.` },
  },
  pateta: {
    slug: 'pateta', name: 'Pateta', backgroundUrl: patetaBackground, desktopBackgroundUrl: patetaDesktop,
    musicUrl: patetaMusic, clickSoundUrl: patetaSound, fontFamily: "'Pateta Invite', sans-serif",
    primary: '#e8700a', secondary: '#2f7a1c', highlight: '#ffe05a', panel: 'rgba(104, 42, 4, .78)',
    panelStrong: 'rgba(104, 42, 4, .92)', line: 'rgba(255, 214, 120, .34)',
    overlay: tint('104, 42, 4'), glow: 'rgba(255, 150, 40, .42)',
    cardRadius: '34px 14px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'toon',
    copy: { ...partyCopy, heroEyebrow: 'Prepare-se para as trapalhadas', age: (age) => `${age} anos de muitas risadas.` },
  },
  'pato-donald': {
    slug: 'pato-donald', name: 'Pato Donald', backgroundUrl: donaldBackground, desktopBackgroundUrl: donaldDesktop,
    musicUrl: donaldMusic, clickSoundUrl: donaldSound, fontFamily: "'Pato Donald Invite', sans-serif",
    primary: '#1a62c4', secondary: '#b0141c', highlight: '#ffd52e', panel: 'rgba(8, 42, 96, .78)',
    panelStrong: 'rgba(8, 42, 96, .92)', line: 'rgba(255, 213, 46, .34)',
    overlay: tint('8, 42, 96'), glow: 'rgba(60, 140, 240, .42)',
    cardRadius: '34px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'toon',
    copy: { ...partyCopy, heroEyebrow: 'Quá quá, chegou a festa', age: (age) => `${age} anos de marés de alegria.` },
  },
  rapunzel: {
    slug: 'rapunzel', name: 'Rapunzel', backgroundUrl: rapunzelBackground, desktopBackgroundUrl: rapunzelDesktop,
    musicUrl: rapunzelMusic, clickSoundUrl: rapunzelSound, fontFamily: "'Rapunzel Invite', sans-serif",
    primary: '#8a45c8', secondary: '#a8640a', highlight: '#ffdc6b', panel: 'rgba(54, 20, 92, .78)',
    panelStrong: 'rgba(54, 20, 92, .92)', line: 'rgba(255, 220, 107, .34)',
    overlay: tint('54, 20, 92'), glow: 'rgba(190, 120, 240, .42)',
    cardRadius: '40px 12px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'toon',
    copy: { ...partyCopy, heroEyebrow: 'Enfim, vejo a luz brilhar', age: (age) => `${age} anos iluminados por lanternas.` },
  },
  'o-rei-leao': {
    slug: 'o-rei-leao', name: 'O Rei Leão', backgroundUrl: reiLeaoBackground, desktopBackgroundUrl: reiLeaoDesktop,
    musicUrl: reiLeaoMusic, clickSoundUrl: reiLeaoSound, fontFamily: "'O Rei Leão Invite', sans-serif",
    primary: '#e0601a', secondary: '#7c1c08', highlight: '#ffc02e', panel: 'rgba(78, 24, 6, .78)',
    panelStrong: 'rgba(78, 24, 6, .92)', line: 'rgba(255, 192, 46, .34)',
    overlay: tint('78, 24, 6'), glow: 'rgba(255, 130, 40, .42)',
    cardRadius: '12px 34px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'wakanda',
    copy: { ...partyCopy, heroEyebrow: 'O ciclo sem fim', age: (age) => `${age} anos reinando na savana.` },
  },
  stitch: {
    slug: 'stitch', name: 'Stitch', backgroundUrl: stitchBackground, desktopBackgroundUrl: stitchDesktop,
    musicUrl: stitchMusic, clickSoundUrl: stitchSound, fontFamily: "'Stitch Invite', sans-serif",
    primary: '#2483d6', secondary: '#b83a78', highlight: '#ffc4de', panel: 'rgba(14, 44, 104, .78)',
    panelStrong: 'rgba(14, 44, 104, .92)', line: 'rgba(150, 220, 255, .34)',
    overlay: tint('14, 44, 104'), glow: 'rgba(60, 160, 240, .42)',
    cardRadius: '42px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'ocean',
    copy: { ...partyCopy, heroEyebrow: 'Ohana quer dizer família', age: (age) => `${age} anos e ninguém fica para trás.` },
  },
  'toy-story': {
    slug: 'toy-story', name: 'Toy Story', backgroundUrl: toyStoryBackground, desktopBackgroundUrl: toyStoryDesktop,
    musicUrl: toyStoryMusic, clickSoundUrl: toyStorySound, fontFamily: "'Toy Story Invite', sans-serif",
    primary: '#2f86dc', secondary: '#c0121c', highlight: '#ffd21a', panel: 'rgba(14, 48, 104, .78)',
    panelStrong: 'rgba(14, 48, 104, .92)', line: 'rgba(255, 210, 26, .34)',
    overlay: tint('14, 48, 104'), glow: 'rgba(80, 170, 250, .42)',
    cardRadius: '12px', photoRadius: '18px', headingTracking: '.02em', backgroundPosition: 'center', visual: 'toon',
    copy: { ...partyCopy, heroEyebrow: 'Amigo, estou aqui', age: (age) => `${age} anos com os melhores amigos.` },
  },
  woody: {
    slug: 'woody', name: 'Woody', backgroundUrl: woodyBackground, desktopBackgroundUrl: woodyDesktop,
    musicUrl: woodyMusic, clickSoundUrl: woodySound, fontFamily: "'Woody Invite', sans-serif",
    primary: '#a8622a', secondary: '#7a1410', highlight: '#ffc74a', panel: 'rgba(74, 32, 8, .78)',
    panelStrong: 'rgba(74, 32, 8, .92)', line: 'rgba(255, 199, 74, .34)',
    overlay: tint('74, 32, 8'), glow: 'rgba(220, 140, 60, .42)',
    cardRadius: '10px 26px', photoRadius: '14px', headingTracking: '.02em', backgroundPosition: 'center', visual: 'retro',
    copy: { ...partyCopy, heroEyebrow: 'Tem uma cobra na minha bota', age: (age) => `${age} anos de aventura no velho oeste.` },
  },
};
