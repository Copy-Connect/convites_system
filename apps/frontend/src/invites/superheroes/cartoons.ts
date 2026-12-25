import type { CartoonThemeSlug } from './catalog';
import type { SuperheroThemeConfig } from './themes';
import blueyBackground from '@/assets/images/Mobile/Desenhos Animados/Bluey/bg1.png';
import blueyDesktop from '@/assets/images/Desktop/bluey/bg1.webp';
import blueyMusic from '@/assets/music/Desenhos/Bluey/A Música-Tema de Bluey! _ Bluey Português Brasil Canal Oficial.mp3';
import blueySound from '@/assets/sound/Desenhos/Bluey/clique.wav';
import bobEsponjaBackground from '@/assets/images/Mobile/Desenhos Animados/Bob Esponja/bg1.png';
import bobEsponjaDesktop from '@/assets/images/Desktop/bob-esponja/bg1.webp';
import bobEsponjaMusic from '@/assets/music/Desenhos/Bob Esponja/Bob Esponja _ Música de abertura _ Brasil _ Nickelodeon em Português.mp3';
import bobEsponjaSound from '@/assets/sound/Desenhos/Bob Esponja/clique.mp3';
import galinhaBackground from '@/assets/images/Mobile/Desenhos Animados/Galinha Pintafinha/bg1.png';
import galinhaDesktop from '@/assets/images/Desktop/galinha-pintadinha/bg1.webp';
import galinhaMusic from '@/assets/music/Desenhos/Galinha Pintadinha/Galinha Pintadinha - videoclip infantil animado.mp3';
import galinhaSound from '@/assets/sound/Desenhos/Galinha Pintadinha/clique.wav';
import minionsBackground from '@/assets/images/Mobile/Desenhos Animados/Minions/bg1.png';
import minionsDesktop from '@/assets/images/Desktop/minions/bg1.webp';
import minionsMusic from "@/assets/music/Desenhos/Minion/Universal Pictures 1997-2012 logo with Minions' acapella.mp3";
import minionsSound from '@/assets/sound/Desenhos/Minion/clique.mp3';
import mundoBitaBackground from '@/assets/images/Mobile/Desenhos Animados/MundoBita/bg1.png';
import mundoBitaDesktop from '@/assets/images/Desktop/mundo-bita/bg1.webp';
import mundoBitaMusic from '@/assets/music/Desenhos/Mundo Bita/Mundo Bita - Parabéns do Bita [clipe infantil].mp3';
import mundoBitaSound from '@/assets/sound/Desenhos/Mundo Bita/clique.mp3';
import patrulhaBackground from '@/assets/images/Mobile/Desenhos Animados/Patrulha Canina/bg1.png';
import patrulhaDesktop from '@/assets/images/Desktop/patrulha-canina/bg1.webp';
import patrulhaMusic from '@/assets/music/Desenhos/Patrulha Canina/Patrulha Canina Brasil _ Música Temática (Música) _ Nick Jr..mp3';
import patrulhaSound from '@/assets/sound/Desenhos/Patrulha Canina/clique.mp3';
import peppaBackground from '@/assets/images/Mobile/Desenhos Animados/Peppa Pig/bg1.png';
import peppaDesktop from '@/assets/images/Desktop/peppa-pig/bg1.webp';
import peppaMusic from '@/assets/music/Desenhos/Pepa Pig/Abertura Peppa Pig - Discovery Kids  TV Cultura.mp3';
import peppaSound from '@/assets/sound/Desenhos/Pepa Pig/clique.mp3';
import scoobyBackground from '@/assets/images/Mobile/Desenhos Animados/ScoobyDoo/bg1.png';
import scoobyDesktop from '@/assets/images/Desktop/scooby-doo/bg1.webp';
import scoobyMusic from '@/assets/music/Desenhos/Scooby Doo/[HDTV] Abertura do Desenho _O Que Há de Novo, Scooby Doo__ (Sbt).mp3';
import scoobySound from '@/assets/sound/Desenhos/Scooby Doo/clique.mp3';
import monicaBackground from '@/assets/images/Mobile/Desenhos Animados/Turma da Mônica/Bg1.png';
import monicaDesktop from '@/assets/images/Desktop/turma-da-monica/bg1.webp';
import monicaMusic from '@/assets/music/Desenhos/Turma da Mônica/Música da Mônica.mp3';
import monicaSound from '@/assets/sound/Desenhos/Turma da Mônica/clique.mp3';

/** Fundo colorido e transparente: o desenho continua alegre e o texto, atrás do qual ele é mais forte, legível. */
const tint = (rgb: string) =>
  `radial-gradient(ellipse 70% 42% at 40% 38%, rgba(${rgb}, .95), rgba(${rgb}, 0)), linear-gradient(180deg, rgba(${rgb}, .72), rgba(${rgb}, .6) 45%, rgba(${rgb}, .96))`;

const cartoonCopy = {
  entry: 'Oi! Você foi convidado para a minha festa. Toque no botão abaixo para confirmar sua presença.',
  confirmation: (name: string) => `Oba! Sua presença está confirmada na festa de ${name}.`,
};

export const cartoonThemes: Record<CartoonThemeSlug, SuperheroThemeConfig> = {
  bluey: {
    slug: 'bluey', name: 'Bluey', backgroundUrl: blueyBackground, desktopBackgroundUrl: blueyDesktop,
    musicUrl: blueyMusic, clickSoundUrl: blueySound, fontFamily: "'Bluey Invite', sans-serif",
    primary: '#3f8fd0', secondary: '#23406f', highlight: '#ffc870', panel: 'rgba(20, 48, 92, .78)',
    panelStrong: 'rgba(20, 48, 92, .92)', line: 'rgba(168, 216, 245, .34)',
    overlay: tint('20, 48, 92'), glow: 'rgba(70, 149, 204, .42)',
    cardRadius: '34px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'toon',
    copy: { ...cartoonCopy, heroEyebrow: 'Dia de brincar em família', age: (age) => `${age} anos de muita brincadeira no quintal.` },
  },
  'bob-esponja': {
    slug: 'bob-esponja', name: 'Bob Esponja', backgroundUrl: bobEsponjaBackground, desktopBackgroundUrl: bobEsponjaDesktop,
    musicUrl: bobEsponjaMusic, clickSoundUrl: bobEsponjaSound, fontFamily: "'Bob Esponja Invite', sans-serif",
    primary: '#0f9ac4', secondary: '#7a4a10', highlight: '#ffe21f', panel: 'rgba(4, 62, 98, .78)',
    panelStrong: 'rgba(4, 62, 98, .92)', line: 'rgba(140, 232, 250, .34)',
    overlay: tint('4, 62, 98'), glow: 'rgba(0, 178, 226, .42)',
    cardRadius: '40px 18px', photoRadius: '50%', headingTracking: '.01em', backgroundPosition: 'center', visual: 'ocean',
    copy: { ...cartoonCopy, heroEyebrow: 'Direto da Fenda do Biquíni', age: (age) => `${age} anos de festa no fundo do mar.` },
  },
  'galinha-pintadinha': {
    slug: 'galinha-pintadinha', name: 'Galinha Pintadinha', backgroundUrl: galinhaBackground, desktopBackgroundUrl: galinhaDesktop,
    musicUrl: galinhaMusic, clickSoundUrl: galinhaSound, fontFamily: "'Galinha Invite', sans-serif",
    primary: '#1d8fe8', secondary: '#c01f36', highlight: '#ffd43b', panel: 'rgba(10, 48, 116, .78)',
    panelStrong: 'rgba(10, 48, 116, .92)', line: 'rgba(150, 212, 255, .34)',
    overlay: tint('10, 48, 116'), glow: 'rgba(29, 143, 232, .42)',
    cardRadius: '40px', photoRadius: '50%', headingTracking: '.01em', backgroundPosition: 'center', visual: 'dots',
    copy: { ...cartoonCopy, heroEyebrow: 'Festa no galinheiro', age: (age) => `${age} anos de muita cantoria.` },
  },
  minions: {
    slug: 'minions', name: 'Minions', backgroundUrl: minionsBackground, desktopBackgroundUrl: minionsDesktop,
    musicUrl: minionsMusic, clickSoundUrl: minionsSound, fontFamily: "'Minions Invite', sans-serif",
    primary: '#2f6bb0', secondary: '#1d3a66', highlight: '#ffd21f', panel: 'rgba(18, 38, 78, .78)',
    panelStrong: 'rgba(18, 38, 78, .92)', line: 'rgba(255, 218, 80, .34)',
    overlay: tint('18, 38, 78'), glow: 'rgba(255, 200, 30, .42)',
    cardRadius: '46px', photoRadius: '50%', headingTracking: '.01em', backgroundPosition: 'center', visual: 'toon',
    copy: { ...cartoonCopy, heroEyebrow: 'Bello! Vai ter festa', age: (age) => `${age} anos de muita bagunça e banana.` },
  },
  'mundo-bita': {
    slug: 'mundo-bita', name: 'Mundo Bita', backgroundUrl: mundoBitaBackground, desktopBackgroundUrl: mundoBitaDesktop,
    musicUrl: mundoBitaMusic, clickSoundUrl: mundoBitaSound, fontFamily: "'Mundo Bita Invite', sans-serif",
    primary: '#8c3fd1', secondary: '#4a1484', highlight: '#ffa13a', panel: 'rgba(50, 18, 94, .78)',
    panelStrong: 'rgba(50, 18, 94, .92)', line: 'rgba(214, 170, 255, .34)',
    overlay: tint('50, 18, 94'), glow: 'rgba(150, 80, 225, .42)',
    cardRadius: '36px', photoRadius: '50%', headingTracking: '.01em', backgroundPosition: 'center', visual: 'dots',
    copy: { ...cartoonCopy, heroEyebrow: 'Um mundo de imaginação', age: (age) => `${age} anos de música, dança e fantasia.` },
  },
  'patrulha-canina': {
    slug: 'patrulha-canina', name: 'Patrulha Canina', backgroundUrl: patrulhaBackground, desktopBackgroundUrl: patrulhaDesktop,
    musicUrl: patrulhaMusic, clickSoundUrl: patrulhaSound, fontFamily: "'Patrulha Invite', sans-serif",
    primary: '#1c6fd0', secondary: '#a81526', highlight: '#ffd84a', panel: 'rgba(6, 34, 88, .78)',
    panelStrong: 'rgba(6, 34, 88, .92)', line: 'rgba(150, 196, 250, .34)',
    overlay: tint('6, 34, 88'), glow: 'rgba(40, 128, 235, .42)',
    cardRadius: '14px 34px', photoRadius: '28px', headingTracking: '.03em', backgroundPosition: 'center', visual: 'shield',
    copy: { ...cartoonCopy, heroEyebrow: 'Filhotes, preparar para a festa', age: (age) => `${age} anos prontos para qualquer resgate.` },
  },
  'peppa-pig': {
    slug: 'peppa-pig', name: 'Peppa Pig', backgroundUrl: peppaBackground, desktopBackgroundUrl: peppaDesktop,
    musicUrl: peppaMusic, clickSoundUrl: peppaSound, fontFamily: "'Peppa Invite', sans-serif",
    primary: '#e2558c', secondary: '#a2285f', highlight: '#ffd1e1', panel: 'rgba(112, 26, 72, .78)',
    panelStrong: 'rgba(112, 26, 72, .92)', line: 'rgba(255, 190, 214, .34)',
    overlay: tint('112, 26, 72'), glow: 'rgba(240, 101, 154, .42)',
    cardRadius: '44px', photoRadius: '50%', headingTracking: '.02em', backgroundPosition: 'center', visual: 'toon',
    copy: { ...cartoonCopy, heroEyebrow: 'Pulos na poça de lama', age: (age) => `${age} anos de muitas risadas em família.` },
  },
  'scooby-doo': {
    slug: 'scooby-doo', name: 'Scooby-Doo', backgroundUrl: scoobyBackground, desktopBackgroundUrl: scoobyDesktop,
    musicUrl: scoobyMusic, clickSoundUrl: scoobySound, fontFamily: "'Scooby Invite', sans-serif",
    primary: '#1097a8', secondary: '#5a2a9c', highlight: '#b6ee3c', panel: 'rgba(34, 16, 70, .78)',
    panelStrong: 'rgba(34, 16, 70, .92)', line: 'rgba(166, 227, 46, .34)',
    overlay: tint('34, 16, 70'), glow: 'rgba(125, 60, 201, .42)',
    cardRadius: '28px 10px', photoRadius: '30px', headingTracking: '.03em', backgroundPosition: 'center', visual: 'retro',
    copy: { ...cartoonCopy, heroEyebrow: 'Um mistério para resolver', age: (age) => `${age} anos e nenhuma pista sobre o tamanho do bolo.` },
  },
  'turma-da-monica': {
    slug: 'turma-da-monica', name: 'Turma da Mônica', backgroundUrl: monicaBackground, desktopBackgroundUrl: monicaDesktop,
    musicUrl: monicaMusic, clickSoundUrl: monicaSound, fontFamily: "'Monica Invite', sans-serif",
    primary: '#d81f2c', secondary: '#1f6cab', highlight: '#ffdf2b', panel: 'rgba(98, 12, 24, .78)',
    panelStrong: 'rgba(98, 12, 24, .92)', line: 'rgba(255, 214, 120, .34)',
    overlay: tint('98, 12, 24'), glow: 'rgba(226, 60, 60, .42)',
    cardRadius: '10px 30px', photoRadius: '22px', headingTracking: '.01em', backgroundPosition: 'center', visual: 'comic',
    copy: { ...cartoonCopy, heroEyebrow: 'Festa no bairro do Limoeiro', age: (age) => `${age} anos de planos infalíveis e muita alegria.` },
  },
};
