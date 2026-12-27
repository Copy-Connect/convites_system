import type { OriginalThemeSlug } from '../catalog';
import type { ButtonArt } from './art';
import { bow, bubbles, checker, crown, cut, dots, flame, flower, heart, paw, pill, pointed, range, rays, spark, star } from './shapes';

/*
 * Botões dos temas próprios. Todos têm o desenho à esquerda e a frase à direita;
 * mudam a placa, as cores, a estampa e o desenho, feito em volta do ponto 0,0.
 */
type Trio = [string, string, string];

const gold: Trio = ['#fff0a8', '#e6ac2c', '#8a5408'];
const silver: Trio = ['#ffffff', '#b9c4d4', '#5a6880'];
const cream: Trio = ['#ffffff', '#ffe9c4', '#c99a5a'];
const wood: Trio = ['#d99a5a', '#9a5c2a', '#54290e'];

const shapes = {
  pill: [pill(30, 38, 424, 116, 58), pill(41, 49, 402, 94, 47)],
  card: [pill(32, 38, 420, 116, 26), pill(43, 49, 398, 94, 17)],
  cut: [cut(30, 38, 424, 116, 28), cut(42, 49, 400, 94, 23)],
  sign: [pointed(22, 36, 440, 120, 34), pointed(37, 48, 410, 96, 27)],
  wave: [
    'M56 44Q96 28 144 42T240 42 336 42 424 44Q460 60 452 96 456 134 424 148 384 162 336 150T240 150 144 150 56 148Q24 132 30 96 24 60 56 44Z',
    'M62 55Q100 41 146 53T240 53 334 53 418 55Q446 68 440 96 443 125 418 137 382 149 334 139T240 139 146 139 62 137Q38 124 42 96 38 68 62 55Z',
  ],
} as const;

const patterns = {
  rays: rays(250, 176, 300, 24, 'fill="#fff" opacity=".13"'),
  dots: dots(40, 58, 26, 17, 5, 4, 'fill="#fff" opacity=".2"'),
  check: checker(30, 121, 13, 34, 2, 'fill="#fff" opacity=".22"'),
  stripes: `<path d="M150 170 230 20M210 170 290 20M270 170 350 20M330 170 410 20M390 170 470 20" stroke="#fff" stroke-width="22" opacity=".1"/>`,
  planks: '<path d="M30 78H460M30 110H460M170 48V78M330 78V110M220 110V150" stroke="#000" stroke-width="3" opacity=".18"/>',
  waves: `<path d="M20 122q24-18 48 0${'t48 0'.repeat(9)}V170H20Z" fill="#fff" opacity=".2"/>`,
  stars: range(12).map((i) => `<polygon class="hb-twinkle" style="animation-delay:${(i % 5) * 0.4}s" points="${star(160 + ((i * 97) % 280), 60 + ((i * 41) % 78), 4 + (i % 3) * 2, 0.4)}" fill="#fff" opacity=".6"/>`).join(''),
};

const ink = '#2b1b3d';
/** Desenho com o contorno padrão. */
const drawing = (content: string, move = 'hb-sway') =>
  `<g transform="translate(88 92)"><g class="${move}" style="transform-origin:0 0" stroke="${ink}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round" fill="none">${content}</g></g>`;
const eyes = (x: number, y: number, gap = 12) => `<g fill="${ink}" stroke="none"><circle cx="${x - gap}" cy="${y}" r="4"/><circle cx="${x + gap}" cy="${y}" r="4"/></g>`;
const smile = (x: number, y: number, w = 10) => `<path d="M${x - w} ${y}Q${x} ${y + w * 1.1} ${x + w} ${y}"/>`;
const cloud = '<path d="M-58 44Q-74 42-68 26-60 14-46 20-38 4-20 14-4 6 2 22 16 22 14 36 12 46 0 44Z" fill="#fff"/>';
const lion = (mane: string, fur: string) =>
  `<path d="M0-64Q14-52 28-56 32-42 48-38 46-22 60-10 50 2 54 18 40 24 38 40 22 42 14 54 0 46-14 54-22 42-38 40-40 24-54 18-50 2-60-10-46-22-48-38-32-42-28-56-14-52 0-64Z" fill="${mane}"/><path d="M-30-14Q-32-36 0-36T30-14Q34 32 0 34T-30-14Z" fill="${fur}"/>${eyes(0, -10, 13)}<path d="M-8 4H8L0 13Z" fill="${ink}"/><path d="M0 13Q-4 24-14 19M0 13Q4 24 14 19"/>`;

type Look = {
  label: string;
  shape: keyof typeof shapes;
  pattern: keyof typeof patterns;
  metal: Trio;
  fill: Trio;
  stroke: string;
  icon: string;
  size?: number;
  extra?: string;
};

const sparks = spark(430, 40, 13) + spark(452, 140, 9, '#fff', 0.8);

const looks: Record<OriginalThemeSlug, Look> = {
  'boteco-do-aniversariante': {
    label: 'TIM-TIM!', shape: 'card', pattern: 'planks', metal: gold, fill: ['#e58a3c', '#c05a20', '#8a3410'], stroke: '#4a1a06',
    icon: drawing('<path d="M34-20H52Q66-20 66 4T52 30H34" stroke-width="13"/><path d="M34-20H52Q66-20 66 4T52 30H34" stroke="#fff" stroke-width="5"/><path d="M-38-30H38V50Q38 58 28 58H-28Q-38 58-38 50Z" fill="#ffc22e"/><path d="M-20-6V40M20-6V40" stroke="#fff" opacity=".7" stroke-width="6"/><path d="M-44-24Q-58-46-34-54-24-72-4-62 18-74 28-56 52-54 44-28 32-14 20-22 14-6 0-18-16-8-24-20-36-14-44-24Z" fill="#fff"/>', 'hb-bounce'),
    extra: bubbles([[420, 124, 7], [436, 108, 5], [402, 132, 4]]),
  },
  'boletos-vencidos': {
    label: 'TÁ PAGO!', shape: 'cut', pattern: 'stripes', metal: silver, fill: ['#f06a5a', '#cf3636', '#8e1c26'], stroke: '#4c0a14',
    icon: drawing(`<path d="M-44-60H44V58L30 48 15 58 0 48-15 58-30 48-44 58Z" fill="#fff"/><path d="M-30-42H12M-30-28H30" stroke="#8a93a8"/><path d="M-28 16V38M-20 16V38M-9 16V38M0 16V38M8 16V38M19 16V38M28 16V38" stroke-width="5" stroke-linecap="butt"/><g transform="rotate(-14)"><path d="M-40-16H40V8H-40Z" fill="#ffd84d" stroke="#c22a2a"/><text x="0" y="-3" text-anchor="middle" dominant-baseline="central" font-family="Arial,sans-serif" font-weight="900" font-size="17" fill="#c22a2a" stroke="none">VENCIDO</text></g>`),
  },
  blogueirinha: {
    label: 'ARRASTA PRA CIMA', shape: 'pill', pattern: 'dots', metal: ['#fff0fa', '#ffb0dc', '#b83a8a'], fill: ['#ff8acb', '#e0409a', '#9a2a9e'], stroke: '#5a0f4a', size: 40,
    icon: drawing(`<circle r="54" fill="#fff"/><circle r="54" stroke="#ff9ad4" stroke-width="12"/><circle r="61"/><circle r="47"/><path d="M-20-32H20V34H-20Z" fill="#3a2a5a"/><path d="M-14-25H14V20H-14Z" fill="#ff9ad4" stroke="none"/><g stroke="none">${heart(0, -5, 0.5, 'fill="#fff" class="hb-pulse"')}<circle cy="27" r="3.5" fill="#fff"/></g>`, 'hb-pulse'),
    extra: sparks,
  },
  'churrasco-do-patrao': {
    label: 'BORA COMER!', shape: 'card', pattern: 'check', metal: ['#ffd9a0', '#d8702a', '#6a2408'], fill: ['#e85a30', '#b8301a', '#701410'], stroke: '#3e0a06', size: 48,
    icon: `${flame(88, 122, 1.35, `fill="#ffb02e" stroke="${ink}" stroke-width="3" class="hb-flicker"`)}${drawing('<path d="M-52 48 50-54" stroke-width="10"/><path d="M-52 48 50-54" stroke="#dfe6ee" stroke-width="4"/><g transform="rotate(-45)"><path d="M-46-22Q-28-30-14-20V20Q-30 28-46 20Z" fill="#8c3a1e"/><path d="M-10-24H10V24H-10Z" fill="#6ac04a"/><path d="M14-21Q30-30 46-20V22Q30 28 14 20Z" fill="#a8482a"/><path d="M-38-12Q-28-16-22-10M22-10Q32-16 38-10" stroke="#f0a070"/></g>')}`,
  },
  'sexta-feira-sua-linda': {
    label: 'SEXTOU!', shape: 'pill', pattern: 'rays', metal: gold, fill: ['#ffa04a', '#e8602a', '#b0341e'], stroke: '#5e1808',
    icon: drawing(`<path d="M-50-44H50V52H-50Z" fill="#fff"/><path d="M-50-44H50V-14H-50Z" fill="#e8374a"/><path d="M-26-56V-36M26-56V-36" stroke-width="8"/><text x="0" y="-27" text-anchor="middle" dominant-baseline="central" font-family="Arial,sans-serif" font-weight="900" font-size="20" fill="#fff" stroke="none">SEXTA</text><path d="M-24 8Q-17-2-10 8M10 8Q17-2 24 8"/><path d="M-18 20H18Q14 42 0 42T-18 20Z" fill="#8a1c30"/>`, 'hb-bounce'),
    extra: sparks,
  },
  'a-coluna-ja-era': {
    label: 'AI, MINHAS COSTAS', shape: 'card', pattern: 'dots', metal: silver, fill: ['#5ab4c0', '#2f8496', '#1d5268'], stroke: '#0c2c3c', size: 40,
    icon: drawing(`<g transform="rotate(-16)"><path d="M-22-46H22L30 44H-30Z" fill="#fff"/><path d="M-26-4H26L29 28H-29Z" fill="#4ac0a0"/><path d="M-30 44H30V54H-30Z" fill="#d9e2ec"/><path d="M-15-62H15V-46H-15Z" fill="#e8504a"/>${eyes(0, 6, 9)}${smile(0, 14, 7)}</g><path d="M48-40 58-54M54-24 70-28" stroke="#ffe27a"/>`),
  },
  'procurado-vivo-ou-cansado': {
    label: 'ME ENTREGO!', shape: 'sign', pattern: 'planks', metal: wood, fill: ['#e8b878', '#c08848', '#8a5826'], stroke: '#42200a', size: 46,
    icon: `<polygon points="${star(88, 94, 66, 0.52)}" fill="url(#METAL)" stroke="${ink}" stroke-width="4.5" stroke-linejoin="round"/><polygon class="hb-pulse" points="${star(88, 94, 50, 0.52)}" fill="#ffd04a" stroke="#8a5408" stroke-width="3" stroke-linejoin="round"/>${drawing(`${eyes(0, -2, 10)}${smile(0, 9, 8)}`)}`,
  },
  'plantao-urgente': {
    label: 'AO VIVO', shape: 'cut', pattern: 'stripes', metal: silver, fill: ['#3f86e0', '#1c4fa8', '#0c2a66'], stroke: '#06183e',
    icon: drawing('<path d="M-14 4H14L10 60H-10Z" fill="#2f3a5c"/><path d="M-26-22Q-26-56 0-56T26-22Q26 6 0 6T-26-22Z" fill="#cfd8e6"/><path d="M-24-34H24M-26-20H26M-22-6H22M-10-54V4M10-54V4" stroke-width="2.5"/><path d="M-24 14H24V38H-24Z" fill="#e02a3a"/><text x="0" y="27" text-anchor="middle" dominant-baseline="central" font-family="Arial,sans-serif" font-weight="900" font-size="15" fill="#fff" stroke="none">FESTA</text>'),
    extra: '<circle class="hb-flicker" cx="430" cy="66" r="9" fill="#ff3a4a" stroke="#fff" stroke-width="2.5"/>',
  },
  'barraco-no-grupo-da-familia': {
    label: 'ENTRAR NO GRUPO', shape: 'pill', pattern: 'dots', metal: ['#f2fff0', '#a4e6b4', '#2f7a50'], fill: ['#4ccb84', '#239a62', '#0f5f48'], stroke: '#053a2c', size: 40,
    icon: drawing(`<path d="M-54-46H54Q62-46 62-36V20Q62 30 52 30H-10L-34 54V30H-52Q-62 30-62 20V-36Q-62-46-54-46Z" fill="#fff"/>${flower(-30, -8, 24, '#ff8ab4', '#ffd84d')}<path d="M4-22H44M4-6H44M4 10H28" stroke="#4ca06a" stroke-width="6"/>`, 'hb-bounce'),
    extra: '<circle class="hb-pulse" cx="140" cy="46" r="17" fill="#e8303c" stroke="#fff" stroke-width="3"/><text x="140" y="47" text-anchor="middle" dominant-baseline="central" font-family="Arial,sans-serif" font-weight="900" font-size="16" fill="#fff">99</text>',
  },
  'academia-amanha-eu-vou': {
    label: 'SÓ MAIS UMA!', shape: 'cut', pattern: 'stripes', metal: ['#e8edf4', '#8a96a8', '#333c4e'], fill: ['#ff8a3c', '#dc5218', '#8e2a0c'], stroke: '#441002', size: 46,
    icon: drawing('<g transform="rotate(-18)"><path d="M-46-7H46V7H-46Z" fill="#cfd8e4"/><path d="M-46-34H-28V34H-46ZM28-34H46V34H28Z" fill="#3a4460"/><path d="M-62-22H-46V22H-62ZM46-22H62V22H46Z" fill="#c9f24a"/></g><g transform="translate(6 -46)"><path d="M-18 14H18L13 32H-13Z" fill="#ff8ab4"/><path d="M-22 14Q-26-8 0-12 26-8 22 14Z" fill="#fff4dc"/><circle cy="-15" r="6" fill="#e8303c"/></g>', 'hb-bounce'),
  },
  'louca-das-plantas': {
    label: 'REGAR A FESTA', shape: 'wave', pattern: 'dots', metal: ['#d8f0a0', '#6aa83a', '#2a5a1c'], fill: ['#7ac45a', '#3c8c40', '#1c5630'], stroke: '#0c3018', size: 46,
    icon: drawing(`<path d="M0 8Q-8-26-46-34-44 2 0 8ZM0 8Q8-26 46-34 44 2 0 8ZM0 8Q-22-30 0-64 22-30 0 8Z" fill="#5cc45a"/><path d="M0 8V-40M0 8-28-20M0 8 28-20" stroke-width="3"/><path d="M-34 8H34L26 58H-26Z" fill="#d8763c"/><path d="M-40 4H40V20H-40Z" fill="#ee8f52"/>${eyes(0, 33, 11)}${smile(0, 41, 8)}`),
  },
  'mae-e-pai-de-pet': {
    label: 'AU! MIAU!', shape: 'pill', pattern: 'dots', metal: cream, fill: ['#6ab4ee', '#2f80cc', '#1c4f92'], stroke: '#0c2a58',
    icon: drawing(`<path d="M-36-34Q-64-46-62-4-58 24-42 14ZM36-34Q64-46 62-4 58 24 42 14Z" fill="#8a4a2a"/><path d="M-40-14Q-38-50 0-50T40-14Q46 46 0 48T-40-14Z" fill="#e8a45c"/><ellipse cy="20" rx="24" ry="19" fill="#fff4e0"/>${eyes(0, -10, 17)}<path d="M-9 8H9L0 18Z" fill="${ink}"/><path d="M-9 26H9V38Q9 48 0 48T-9 38Z" fill="#ff7a94"/>`, 'hb-bounce'),
    extra: paw(428, 62, 0.7, 'fill="#fff" opacity=".7"') + paw(408, 128, 0.55, 'fill="#fff" opacity=".5"'),
  },
  'modo-aviao': {
    label: 'EMBARCAR', shape: 'card', pattern: 'waves', metal: silver, fill: ['#6cc0f4', '#2a84d4', '#174f96'], stroke: '#0a2a5a', size: 52,
    icon: drawing(`${cloud}<g transform="rotate(-28) translate(4 -6)"><path d="M-6-8-26-52H-10L24-8ZM-6 10-26 50H-10L24 10Z" fill="#ff9a3c"/><path d="M-58-24H-44L-30-6V8H-50Z" fill="#ff9a3c"/><path d="M-54 6Q-50-14-20-14H34Q64-12 66 4 62 16 36 16H-40Q-54 16-54 6Z" fill="#fff"/><path d="M44-8Q56-6 58 2H44Z" fill="#4aa8e8"/><g fill="#4aa8e8" stroke="none"><circle cx="-18" cy="0" r="4.5"/><circle cx="-2" cy="0" r="4.5"/><circle cx="14" cy="0" r="4.5"/><circle cx="30" cy="0" r="4.5"/></g></g>`, 'hb-bounce'),
  },
  'karaoke-desafinado': {
    label: 'SOLTA O SOM!', shape: 'cut', pattern: 'stars', metal: ['#b8fbff', '#38c4e8', '#3a2a9c'], fill: ['#ee54c0', '#a82aa4', '#541c86'], stroke: '#28084e', size: 46,
    icon: drawing('<g transform="rotate(34)"><path d="M-14 0H14L9 62H-9Z" fill="#3a2a6a"/><path d="M-20-6H20V6H-20Z" fill="#ffd04a"/><circle cy="-32" r="29" fill="#dfe6f4"/><path d="M-25-46H25M-29-32H29M-25-18H25M-12-58V-6M12-58V-6" stroke-width="2.5"/></g><path d="M-46 24V-6L-24-12V18" stroke="#ffe27a"/><g fill="#ffe27a"><ellipse cx="-52" cy="26" rx="8" ry="6"/><ellipse cx="-30" cy="20" rx="8" ry="6"/></g>'),
  },
  'novela-das-nove': {
    label: 'VER A CENA', shape: 'wave', pattern: 'rays', metal: gold, fill: ['#d84a58', '#a01c3c', '#560c2c'], stroke: '#2e0418', size: 48,
    icon: drawing('<path d="M-54 34Q-50-44 0-50T54 34Q50 54 28 50L0 40-28 50Q-50 54-54 34Z" fill="#7a3a1c"/><path d="M-32-6Q-32-34 0-34T32-6Q32 42 0 44T-32-6Z" fill="#ffd2ae"/><path d="M-22-6Q-15-14-8-6M8-6Q15-14 22-6M-24-20-8-16M24-20 8-16"/><ellipse cy="22" rx="8" ry="10" fill="#c01c3c"/><path class="hb-twinkle" d="M-18 4Q-26 16-18 20-10 16-18 4Z" fill="#7ad4ff" stroke-width="2.5"/>'),
  },
  'rainha-do-cafe': {
    label: 'PASSAR O CAFÉ', shape: 'pill', pattern: 'dots', metal: gold, fill: ['#c88a52', '#8a5028', '#4a2612'], stroke: '#260f04', size: 46,
    icon: drawing(`<path d="M36-4H48Q62-4 60 14T34 32" stroke-width="12"/><path d="M36-4H48Q62-4 60 14T34 32" stroke="#fff" stroke-width="4"/><path d="M-44-14H42Q42 48 0 50T-44-14Z" fill="#fff"/><ellipse cx="-1" cy="-14" rx="43" ry="10" fill="#6a3818"/>${eyes(-1, 12, 13)}${smile(-1, 22, 9)}${crown(-1, -44, 0.9, 'fill="#ffd04a"')}`, 'hb-bounce'),
  },
  'pix-da-amizade': {
    label: 'MANDAR CARINHO', shape: 'card', pattern: 'stripes', metal: ['#e4fff8', '#6adcc8', '#136a66'], fill: ['#38c4b0', '#128c84', '#0a5260'], stroke: '#043038', size: 42,
    icon: drawing(`<path d="M-34-62H34Q42-62 42-54V54Q42 62 34 62H-34Q-42 62-42 54V-54Q-42-62-34-62Z" fill="#2a3458"/><path d="M-34-48H34V46H-34Z" fill="#fff"/><g>${heart(0, -14, 1, 'fill="#ff5a7a" class="hb-pulse"')}</g><path d="M-22 24H22M-14 35H14" stroke="#128c84" stroke-width="5"/>`),
    extra: `<g class="hb-bounce"><circle cx="146" cy="52" r="18" fill="#ffd04a" stroke="${ink}" stroke-width="3.5"/><text x="146" y="53" text-anchor="middle" dominant-baseline="central" font-family="Arial,sans-serif" font-weight="900" font-size="17" fill="#8a5408">R$</text></g>`,
  },
  'baile-da-saudade': {
    label: 'APERTA O PLAY', shape: 'card', pattern: 'stripes', metal: ['#ffe9a0', '#ff9a4a', '#b8306a'], fill: ['#f06a9a', '#b8408e', '#5a2a8e'], stroke: '#300f52', size: 44,
    icon: drawing('<path d="M-58-40H58V42H-58Z" fill="#ffd04a"/><path d="M-46-30H46V10H-46Z" fill="#fff"/><path d="M-46-30H46V-20H-46Z" fill="#ff6a8a"/><path d="M-36 42-28 22H28L36 42Z" fill="#d8942a"/><g class="hb-spin" style="transform-origin:-24px -4px"><circle cx="-24" cy="-4" r="12" fill="#3a2a5a"/><path d="M-24-12V4M-32-4H-16" stroke="#fff"/></g><g class="hb-spin" style="transform-origin:24px -4px"><circle cx="24" cy="-4" r="12" fill="#3a2a5a"/><path d="M24-12V4M16-4H32" stroke="#fff"/></g>'),
  },
  'vinho-e-fofoca': {
    label: 'MENINA, SENTA!', shape: 'wave', pattern: 'dots', metal: gold, fill: ['#c44472', '#8a1e50', '#4a1040'], stroke: '#28041e', size: 44,
    icon: drawing(`<path d="M0 14V52M-24 56H24" stroke-width="7"/><path d="M-32-60H32Q42 14 0 16T-32-60Z" fill="#fff"/><path d="M-35-32H35Q36 14 0 16T-35-32Z" fill="#b01c4c"/><g stroke="#fff"><circle cx="-12" cy="-14" r="6" fill="#fff"/><circle cx="12" cy="-14" r="6" fill="#fff"/></g><g fill="${ink}" stroke="none"><circle cx="-10" cy="-14" r="4"/><circle cx="14" cy="-14" r="4"/></g><ellipse cy="4" rx="5" ry="6" fill="#4a0820"/>`),
  },
  'atualizacao-disponivel': {
    label: 'INSTALAR FESTA', shape: 'card', pattern: 'dots', metal: silver, fill: ['#6a9cf4', '#3868d8', '#2a2f8c'], stroke: '#10144a', size: 42,
    icon: drawing(`<path d="M-58-46H58V28H-58Z" fill="#3a4468"/><path d="M-48-36H48V18H-48Z" fill="#7df0c8"/>${eyes(0, -16, 14)}${smile(0, -4, 10)}<path d="M-12 28H12L18 48H-18Z" fill="#cfd8e6"/><path d="M-32 50H32"/>`),
    extra: '<path d="M168 128H420" stroke="#10144a" stroke-opacity=".5" stroke-width="10" stroke-linecap="round"/><path class="hb-pulse" d="M168 128H372" stroke="#7df0c8" stroke-width="6" stroke-linecap="round"/>',
  },
  'leao-de-juda': {
    label: 'CELEBRAR O REI', shape: 'sign', pattern: 'rays', metal: gold, fill: ['#d89a3c', '#9a5c18', '#54280a'], stroke: '#2c1202', size: 42,
    icon: drawing(`${lion('#b8601c', '#f4b850')}${crown(0, -56, 0.95, 'fill="#ffe27a"')}`, 'hb-pulse'), extra: sparks,
  },
  'o-senhor-e-meu-pastor': {
    label: 'VENHA COMIGO', shape: 'wave', pattern: 'waves', metal: cream, fill: ['#84b86a', '#47844c', '#24543c'], stroke: '#0e3020', size: 46,
    icon: drawing(`<path d="M44 62V-34Q44-60 26-60T10-42" stroke-width="12"/><path d="M44 62V-34Q44-60 26-60T10-42" stroke="#c88a4a" stroke-width="5"/><path d="M-26 42V58M4 42V58" stroke-width="8"/><path d="M-50 16Q-64-6-42-14-34-32-14-22 6-32 14-12 34-4 22 16 24 38 2 38-10 50-24 40-48 42-50 16Z" fill="#fff"/><path d="M-60-8Q-38-24-26-4-24 22-42 24-60 18-60-8Z" fill="#4a3a4e"/><g fill="#fff" stroke="none"><circle cx="-48" cy="2" r="3.5"/><circle cx="-36" cy="2" r="3.5"/></g>`),
  },
  'asas-como-aguia': {
    label: 'VOAR ALTO', shape: 'sign', pattern: 'rays', metal: silver, fill: ['#6cacdc', '#2f70a8', '#1c4070'], stroke: '#0a2240', size: 50,
    icon: drawing('<path d="M0 8Q-26-22-68-40-66-8-50 6-54 12-42 20-26 30 0 28ZM0 8Q26-22 68-40 66-8 50 6 54 12 42 20 26 30 0 28Z" fill="#7a4a28"/><path d="M-50 6Q-32 6-20 12M50 6Q32 6 20 12"/><path d="M-14 0H14Q18 34 0 44-18 34-14 0Z" fill="#8a5630"/><path d="M-12 40-18 62H18L12 40Z" fill="#fff"/><path d="M-17-8Q-18-32 0-34 18-32 17-8 12 6 0 6T-17-8Z" fill="#fff"/><path d="M-6-14H6L0 2Z" fill="#ffb42e"/><path d="M-11-19-5-17M11-19 5-17"/>', 'hb-bounce'),
  },
  'ate-aqui-nos-ajudou-o-senhor': {
    label: 'AGRADECER', shape: 'card', pattern: 'rays', metal: cream, fill: ['#d8965c', '#9c5c38', '#58324a'], stroke: '#301420', size: 48,
    icon: drawing(`<path d="M-52 34H52V56H-52Z" fill="#a89cae"/><path d="M-42 12H40V34H-42Z" fill="#c4b8c8"/><path d="M-32-10H34V12H-32Z" fill="#a89cae"/><path d="M-20-32H22V-10H-20Z" fill="#d8cedc"/><g>${heart(0, -46, 0.6, 'fill="#ff6a6a" class="hb-pulse"')}</g>`, 'hb-pulse'),
  },
  'este-e-o-dia': {
    label: 'ALEGRAI-VOS!', shape: 'pill', pattern: 'rays', metal: gold, fill: ['#ffb44a', '#e07a24', '#a8442c'], stroke: '#5a1c0c', size: 42,
    icon: `${rays(86, 92, 60, 12, `fill="#ffe27a" stroke="${ink}" stroke-width="3" class="hb-pulse"`)}${drawing(`<circle r="36" fill="#ffcf3a"/><path d="M-20-6Q-14-16-8-6M8-6Q14-16 20-6"/><path d="M-16 6H16Q12 26 0 26T-16 6Z" fill="#8a1c30"/>`)}`,
  },
  'mulher-virtuosa': {
    label: 'CELEBRAR', shape: 'wave', pattern: 'dots', metal: ['#fff0e4', '#eaa88c', '#a4485a'], fill: ['#e07a94', '#ae3c64', '#6a1e48'], stroke: '#3c0a26', size: 38,
    icon: drawing(`<path d="M-40-26H40L58 0 0 58-58 0Z" fill="#e8305a"/><path d="M-40-26-24 0 0-26 24 0 40-26M-58 0H58M-24 0 0 58 24 0"/>${flower(-34, -40, 20, '#ffd0dc', '#ffd04a')}${flower(34, -40, 20, '#ffd0dc', '#ffd04a')}`, 'hb-pulse'), extra: sparks,
  },
  'armadura-de-deus': {
    label: 'REVESTIR', shape: 'sign', pattern: 'rays', metal: silver, fill: ['#5a80c4', '#2c4c8c', '#14244e'], stroke: '#081230', size: 50,
    icon: drawing('<path d="M-56-50-10 6M56-50 10 6" stroke-width="13"/><path d="M-56-50-10 6M56-50 10 6" stroke="#e4ebf4" stroke-width="6"/><path d="M0-56Q24-40 48-42 52 32 0 62-52 32-48-42-24-40 0-56Z" fill="#e6ac2c"/><path d="M0-42Q20-30 37-31 39 24 0 47-39 24-37-31-20-30 0-42Z" fill="#b02c44"/><path d="M-6-24H6V-10H20V2H6V28H-6V2H-20V-10H-6Z" fill="#ffe9a8" stroke-width="3"/>', 'hb-pulse'),
  },
  'videira-verdadeira': {
    label: 'PERMANECER', shape: 'wave', pattern: 'dots', metal: gold, fill: ['#a46ac4', '#6c3a92', '#3c1e5c'], stroke: '#1e0a34', size: 46,
    icon: drawing(`<path d="M0-30Q4-52 22-62" stroke-width="7"/><path d="M2-36Q-18-64-50-48-46-22-2-28Z" fill="#6cb84a"/><g fill="#8a4ac0">${[[-30, -14], [0, -18], [30, -14], [-16, 10], [16, 10], [0, 36]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="18"/>`).join('')}</g><path d="M-36-20Q-32-26-26-24M-6-24Q-2-30 4-28M24-20Q28-26 34-24M-22 4Q-18-2-12 0M10 4Q14-2 20 0" stroke="#fff"/>`),
  },
  'luz-do-mundo': {
    label: 'FAÇA BRILHAR', shape: 'card', pattern: 'stars', metal: gold, fill: ['#4a62b4', '#2a3882', '#141c50'], stroke: '#080e30', size: 46,
    icon: `<circle class="hb-pulse" cx="88" cy="86" r="66" fill="#ffd86a" opacity=".3"/>${drawing('<path d="M-22-44Q0-76 22-44" stroke-width="6"/><path d="M-28-44H28L34 44H-34Z" fill="#ffe9a0"/><path d="M-34-48H34V-36H-34ZM-40 42H40V56H-40Z" fill="#8a5a2a"/><path d="M-10-36-12 42M10-36 12 42" stroke-width="3"/>')}${flame(88, 92, 0.62, 'fill="#ff9a2a" class="hb-flicker"')}`,
  },
  'noite-de-louvor': {
    label: 'VEM LOUVAR!', shape: 'pill', pattern: 'stars', metal: ['#f4d8ff', '#c06ae8', '#4a2492'], fill: ['#a85ae0', '#6a32b4', '#341a78'], stroke: '#180640', size: 48,
    icon: drawing('<g transform="rotate(28)"><path d="M-6-70H6V-14H-6Z" fill="#7a4420"/><path d="M-10-78H10V-60H-10Z" fill="#a8622e"/><path d="M0-22Q26-26 26-4 26 6 32 16 44 54 0 56-44 54-32 16-26 6-26-4-26-26 0-22Z" fill="#f0a040"/><circle cy="14" r="12" fill="#4a2410"/><path d="M-14 40H14" stroke-width="6"/><path d="M-3-60V40M3-60V40" stroke="#fff" stroke-width="1.5"/></g>'),
  },
  'arca-de-noe': {
    label: 'SUBIR NA ARCA', shape: 'wave', pattern: 'waves', metal: wood, fill: ['#6cc4f4', '#2c8cd4', '#1a5a9c'], stroke: '#0a2c58', size: 44,
    icon: drawing(`<g fill="none" stroke-width="7"><path d="M-54 12A54 54 0 0 1 54 12" stroke="#ff5a6a"/><path d="M-47 12A47 47 0 0 1 47 12" stroke="#ffd04a"/><path d="M-40 12A40 40 0 0 1 40 12" stroke="#5ac46a"/></g><path d="M-24-6H24V14H-24Z" fill="#f0b060"/><path d="M-32-6 0-30 32-6Z" fill="#d84a3a"/><path d="M-62 12H62Q56 54 22 56H-22Q-56 54-62 12Z" fill="#b06a34"/>${eyes(0, 28, 14)}${smile(0, 38, 9)}`, 'hb-bounce'),
  },
  'jardim-da-criacao': {
    label: 'ENTRAR NO JARDIM', shape: 'wave', pattern: 'dots', metal: ['#fff6c0', '#a4d85a', '#3a7a2c'], fill: ['#7cd06a', '#3c9a48', '#1c6044'], stroke: '#0a3622', size: 40,
    icon: `${drawing(`<path d="M0 60V10M0 44Q-30 44-34 20-8 20 0 44ZM0 44Q30 44 34 20 8 20 0 44Z" fill="#4cb850"/>`)}<g class="hb-sway" style="transform-origin:88px 120px">${flower(88, 72, 54, '#ff8ab4', '#ffd84d')}${drawing(`<g transform="translate(0 -20)">${eyes(0, -3, 7)}${smile(0, 4, 6)}</g>`, '')}</g>`,
    extra: flower(428, 60, 15, '#ffe27a', '#ff9a3c') + flower(440, 134, 12, '#c8a4ff', '#ffe27a'),
  },
  'ovelhinha-do-bom-pastor': {
    label: 'BÉÉÉ! VAMOS!', shape: 'pill', pattern: 'dots', metal: cream, fill: ['#ff9ab4', '#e05a84', '#a4345e'], stroke: '#5a1232', size: 46,
    icon: drawing(`<path d="M-34-2Q-66-14-64 10-54 28-32 16ZM34-2Q66-14 64 10 54 28 32 16Z" fill="#ffd2c4"/><path d="M-34-4H34Q38 50 0 52T-34-4Z" fill="#fff"/><path d="M-36 2Q-54-10-40-26-40-48-18-46 0-66 18-46 40-48 40-26 54-10 36 2 26 12 16 2 0 14-16 2-26 12-36 2Z" fill="#fff"/><g fill="#ffb0b8" stroke="none"><circle cx="-22" cy="30" r="6"/><circle cx="22" cy="30" r="6"/></g>${eyes(0, 20, 13)}${smile(0, 32, 9)}`, 'hb-bounce'),
  },
  'davi-o-pequeno-valente': {
    label: 'SER VALENTE!', shape: 'card', pattern: 'rays', metal: wood, fill: ['#f0a050', '#c8642c', '#7e3418'], stroke: '#401404', size: 46,
    icon: drawing('<path d="M-30 58Q-52 8-14-14" stroke-width="7"/><path d="M-22 60Q-22 22 14-4" stroke-width="7"/><path d="M-24-22Q-6-52 26-46 48-26 34-2 12 20-10 8-28-2-24-22Z" fill="#8a4c24"/><path d="M-8-22Q2-40 22-34 34-20 24-6 8 6-4-4-12-10-8-22Z" fill="#c8ccd8"/><path d="M50-50 62-62M56-30H72M34-62 38-76" stroke="#ffe27a"/>'),
  },
  'daniel-e-os-leoes': {
    label: 'RUGIR DE ALEGRIA', shape: 'pill', pattern: 'stars', metal: gold, fill: ['#8a6ac8', '#58409c', '#2e2060'], stroke: '#160c38', size: 40,
    icon: drawing(lion('#c8682a', '#ffc45a'), 'hb-bounce'),
    extra: paw(430, 62, 0.65, 'fill="#ffd670" opacity=".8"') + paw(414, 128, 0.5, 'fill="#ffd670" opacity=".6"'),
  },
  'jonas-e-o-grande-peixe': {
    label: 'MERGULHAR!', shape: 'wave', pattern: 'waves', metal: ['#d8fbff', '#5ac8e8', '#14608c'], fill: ['#4cc4e4', '#1c88b8', '#125484'], stroke: '#062c4c', size: 48,
    icon: drawing(`<path d="M38 8Q60 2 60-22 72-22 74-34 60-40 52-28 40-38 30-30 38-10 26 0Z" fill="#3a78c8"/><path d="M-60 14Q-58-30-12-30 34-28 46 8 40 46-10 48-58 48-60 14Z" fill="#4a90e0"/><path d="M-58 22Q-26 36 20 26 10 48-14 48-54 48-58 22Z" fill="#e4f4ff"/><circle cx="-26" cy="2" r="5" fill="${ink}"/><path d="M-18-32Q-20-48-34-50M-18-32Q-16-50 0-52M-18-32V-54" stroke="#bff0ff"/>`, 'hb-bounce'),
    extra: bubbles([[430, 122, 8], [414, 108, 5], [446, 100, 4]]),
  },
  'moises-e-o-mar-aberto': {
    label: 'ATRAVESSAR!', shape: 'wave', pattern: 'waves', metal: gold, fill: ['#4cc0d4', '#1c86a8', '#0e5478'], stroke: '#042c44', size: 46,
    icon: drawing('<path d="M-24 58H24L10-10H-10Z" fill="#f0cc88"/><path d="M-62 58V-14Q-54-48-26-42-10-34-16-18-28-26-32-12-30 26-24 58ZM62 58V-14Q54-48 26-42 10-34 16-18 28-26 32-12 30 26 24 58Z" fill="#48b4e8"/><path d="M-50 48V0M50 48V0" stroke="#fff"/><path d="M0 40V-60" stroke-width="10"/><path d="M0 40V-60" stroke="#a8683a" stroke-width="4"/>'),
  },
  'jose-e-a-tunica-colorida': {
    label: 'VIVER O SONHO', shape: 'card', pattern: 'stars', metal: ['#ffe27a', '#ff8a5a', '#8a3a9c'], fill: ['#d45aa8', '#8c3a9c', '#48287e'], stroke: '#240c48', size: 44,
    icon: drawing('<path d="M-18-50H18L62-14 46 10 32 0 38 58H-38L-32 0-46 10-62-14Z" fill="#ffd04a"/><g stroke="none"><path d="M-30-6H-20L-24 56H-36Z" fill="#ff5a6a"/><path d="M-18-46H-8L-10 56H-22Z" fill="#ff9a3c"/><path d="M-4-46H6V56H-6Z" fill="#5ac46a"/><path d="M8-46H18L22 56H10Z" fill="#4aa8f0"/><path d="M20-6H30L36 56H24Z" fill="#a86ae0"/></g><path d="M-14-50Q0-34 14-50"/><path d="M-32 12H32V22H-32Z" fill="#8a3a9c"/>'),
  },
  'rainha-ester': {
    label: 'ENTRAR NO PALÁCIO', shape: 'sign', pattern: 'dots', metal: gold, fill: ['#e88ac4', '#b84498', '#6c2a86'], stroke: '#3a0c4c', size: 38,
    icon: drawing(`${crown(0, 0, 1.65, 'fill="#ffd04a" stroke-width="3"')}<g stroke-width="3"><circle cy="-40" r="7" fill="#ff6aa8"/><circle cx="-56" cy="-24" r="7" fill="#7ad4ff"/><circle cx="56" cy="-24" r="7" fill="#7ad4ff"/><path d="M-46 30H46V46H-46Z" fill="#f0a82a"/><circle cx="-24" cy="38" r="4.5" fill="#fff"/><circle cy="38" r="4.5" fill="#ff6aa8"/><circle cx="24" cy="38" r="4.5" fill="#fff"/></g>${eyes(0, 6, 13)}${smile(0, 14, 9)}`, 'hb-pulse'), extra: sparks,
  },
  'presente-de-deus': {
    label: 'ABRIR O PRESENTE', shape: 'pill', pattern: 'stars', metal: ['#fffbe8', '#ffd8a0', '#c4787a'], fill: ['#7ab4f0', '#4a82cc', '#4a4a9c'], stroke: '#1c2460', size: 40,
    icon: `${drawing('<path d="M-46-12H46V54H-46Z" fill="#ff8aa8"/><path d="M-54-28H54V-6H-54Z" fill="#ffa8be"/><path d="M-9-28H9V54H-9Z" fill="#ffe27a"/>', 'hb-bounce')}${bow(88, 54, 0.78, '#ffe27a', ink)}`,
    extra: sparks,
  },
};

export const originalButtonArt = Object.fromEntries(
  Object.entries(looks).map(([slug, look]): [string, ButtonArt] => {
    const [frame, plate] = shapes[look.shape];
    return [slug, {
      label: look.label, size: look.size ?? 58, x: 290, y: 97, maxWidth: look.shape === 'sign' ? 244 : 256,
      textFill: ['#ffffff', '#fff3cf'], textStroke: look.stroke, strokeWidth: 9,
      frame, plate, metal: look.metal, fill: look.fill,
      inside: `${patterns[look.pattern]}<path d="M70 58H410" stroke="#fff" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/>`,
      front: look.icon + (look.extra ?? ''),
    }];
  }),
) as Record<OriginalThemeSlug, ButtonArt>;
