import type { AnimeThemeSlug } from '../catalog';
import type { ButtonArt } from './art';
import { bolt, bow, checker, cut, dots, flame, flower, heart, pill, pointed, range, rays, spark, star } from './shapes';

/** Botões dos animes. Mesmas regras de `art.ts`. */
export const animeButtonArt: Record<AnimeThemeSlug, ButtonArt> = {
  // Pião de metal girando com faíscas.
  beyblade: {
    label: 'GO SHOOT!', size: 48, x: 288, maxWidth: 250,
    textFill: ['#ffffff', '#9fe6ff'], textStroke: '#0a1c4e', strokeWidth: 10,
    frame: pointed(56, 42, 408, 104, 34), plate: pointed(70, 53, 380, 82, 28),
    metal: ['#ffffff', '#a4b4cc', '#465672'], fill: ['#2f7df2', '#1546b4', '#091f62'],
    inside: `<path d="M260 40 470 40 470 160 210 160Z" fill="#e0202c" opacity=".85"/><path d="M260 40 210 160" stroke="#fff" stroke-width="5"/><g class="hb-dash" stroke="#fff" stroke-opacity=".35" stroke-width="4"><path d="M160 66H250M150 124H230M330 62H440M320 128H430"/></g>`,
    front: `<g class="hb-spin" style="transform-origin:94px 94px;animation-duration:2.4s"><polygon points="${star(94, 94, 62, 0.66, 6)}" fill="url(#METAL)" stroke="#0a1c4e" stroke-width="4" stroke-linejoin="round"/><circle cx="94" cy="94" r="38" fill="#1546b4" stroke="#0a1c4e" stroke-width="3"/><path d="M94 58A36 36 0 0 1 125 112L94 94ZM94 130A36 36 0 0 1 63 76L94 94Z" fill="#e0202c"/><circle cx="94" cy="94" r="15" fill="#ffd23b" stroke="#7a4a00" stroke-width="3"/></g>${spark(150, 44, 14, '#fff3a0')}${spark(36, 140, 12, '#9fe6ff', 0.5)}${spark(156, 142, 9, '#fff', 0.9)}`,
  },
  // Estampa xadrez verde e preta, lâmina e fôlego de água.
  'demon-slayer': {
    label: 'RESPIRAR', size: 50, x: 262, y: 88, maxWidth: 290,
    textFill: ['#ffffff', '#c8f4ff'], textStroke: '#04211a', strokeWidth: 11,
    frame: cut(46, 34, 392, 108, 10), plate: cut(56, 44, 372, 88, 7),
    metal: ['#5a5f68', '#24272d', '#0a0b0e'], fill: ['#1fa37c', '#0f7a5c', '#064a38'],
    inside: `${checker(56, 44, 22, 18, 5, 'fill="#0a0f0e" opacity=".82"')}`,
    front: `<g><path d="M70 152 448 146 466 153 448 160 70 158Z" fill="#dfe9f2" stroke="#20262e" stroke-width="2.5"/><path d="M16 149H66V161H16Z" fill="#1b2836" stroke="#000" stroke-width="2"/><path d="M20 149 28 161M32 149 40 161M44 149 52 161" stroke="#dfe9f2" stroke-width="2.5"/><path d="M64 142H72V168H64Z" fill="#d6a534" stroke="#5c3f06" stroke-width="2"/></g><g class="hb-sway"><path d="M28 118Q10 60 66 32 110 14 128 48 134 74 108 78 94 74 100 60 72 60 66 86 66 118 104 122 70 146 28 118Z" fill="#3fb4f0" stroke="#0a3f7c" stroke-width="3.5"/><path d="M40 108Q30 66 70 46 98 34 112 52M54 116Q46 80 72 62" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g><g class="hb-flicker">${flame(434, 58, 0.95, 'fill="#ff6a1f" stroke="#8a1c02" stroke-width="3"')}${flame(435, 70, 0.5, 'fill="#ffe14a"')}</g>`,
  },
  // Aparelho de evolução com tela acesa e circuito.
  digimon: {
    label: 'DIGIVOLVER', size: 42, x: 288, maxWidth: 252, tracking: 1,
    textFill: ['#ffffff', '#ffe88a'], textStroke: '#5c1a00', strokeWidth: 9,
    frame: cut(48, 42, 402, 104, 26), plate: cut(59, 53, 380, 82, 20),
    metal: ['#ffffff', '#c3cfdc', '#64748a'], fill: ['#ffa22e', '#f2650f', '#a62c02'],
    inside: `<g fill="none" stroke="#fff3b0" stroke-opacity=".45" stroke-width="2.5"><path d="M150 66H210L224 80H300M170 124H240L256 110M330 124H380L396 108H440M320 64H400L414 78H440"/></g><g fill="#fff3b0" opacity=".7"><circle cx="300" cy="80" r="4"/><circle cx="256" cy="110" r="4"/><circle cx="330" cy="124" r="4"/><circle cx="320" cy="64" r="4"/></g>`,
    front: `<path d="M94 24Q152 26 156 82 158 144 124 160H64Q30 144 32 82 36 26 94 24Z" fill="#e4edf6" stroke="#33465c" stroke-width="4"/><path d="M94 34Q138 36 142 80 144 134 116 148H72Q44 134 46 80 50 36 94 34Z" fill="#2f8be0"/><rect x="64" y="58" width="60" height="50" rx="8" fill="#c6e68a" stroke="#33465c" stroke-width="4"/><g class="hb-blink" style="transform-origin:94px 82px" fill="#2c4a12"><path d="M74 72h8v8h-8zM106 72h8v8h-8zM78 90h32v6H78zM72 84h6v6h-6zM110 84h6v6h-6z"/></g><circle cx="78" cy="130" r="8" fill="#ffd23b" stroke="#33465c" stroke-width="3"/><circle cx="110" cy="130" r="8" fill="#ef3340" stroke="#33465c" stroke-width="3"/>${spark(432, 50, 14, '#fff3a0')}`,
  },
  // Esfera do dragão e rajada de energia.
  'dragon-ball-z': {
    label: 'KAMEHAMEHA!', size: 48, x: 272, y: 92, maxWidth: 236, tracking: 1,
    textFill: ['#ffffff', '#ffe14a'], textStroke: '#6e1500', strokeWidth: 10,
    frame: 'M80 44H400L470 92 400 140H80Z', plate: 'M84 55H396L450 92 396 129H84Z',
    metal: ['#ffe873', '#f29a11', '#8a3f00'], fill: ['#2f86ea', '#1450b0', '#082464'],
    inside: `<g class="hb-pulse"><path d="M130 92Q300 52 470 56V128Q300 132 130 92Z" fill="#8fe8ff" opacity=".7"/><path d="M170 92Q310 74 470 76V108Q310 110 170 92Z" fill="#fff" opacity=".8"/></g>`,
    front: `<g class="hb-shake"><circle class="hb-pulse" cx="440" cy="92" r="34" fill="#8fe8ff" opacity=".6"/><circle cx="440" cy="92" r="21" fill="#fff"/></g><circle cx="92" cy="92" r="58" fill="#ff9a1a" stroke="#8a3f00" stroke-width="4"/><circle cx="92" cy="92" r="58" fill="#ffc23d" opacity=".4"/><g fill="#d61a12" stroke="#7a0604" stroke-width="1.5">${[[76, 74], [110, 74], [76, 110], [110, 110]].map(([x, y]) => `<polygon points="${star(x, y, 15)}"/>`).join('')}</g><path d="M50 72Q58 48 82 42" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".85"/>`,
  },
  // Rostinho com laço vermelho sobre xadrez rosa.
  'hello-kitty': {
    label: 'OI, AMIGOS!', size: 48, x: 292, y: 98, maxWidth: 244,
    textFill: ['#ffffff', '#fff0f5'], textStroke: '#b3123f', strokeWidth: 10,
    frame: pill(46, 42, 398, 112, 44), plate: pill(57, 53, 376, 90, 34),
    metal: ['#ffffff', '#ffd6e2', '#e8769c'], fill: ['#ffa9c4', '#fb7ba4', '#e04a80'],
    inside: `<path d="${range(10).map((i) => `M${60 + i * 40} 40v120`).join('')}M40 68H450M40 104H450M40 140H450" stroke="#fff" stroke-opacity=".28" stroke-width="16"/>`,
    front: `<g stroke="#3a1420" stroke-width="4" stroke-linejoin="round"><path d="M46 60 42 22 74 38Q96 32 118 38L150 22 146 60Q166 92 148 122 128 146 96 146 64 146 44 122 26 92 46 60Z" fill="#fff"/><g class="hb-blink" style="transform-origin:96px 92px" stroke="none" fill="#17171c"><ellipse cx="66" cy="92" rx="6" ry="9"/><ellipse cx="126" cy="92" rx="6" ry="9"/></g><ellipse cx="96" cy="106" rx="8" ry="6" fill="#ffd23b" stroke-width="3"/><path d="M22 90 44 94M20 108 44 108M170 90 148 94M172 108 148 108" stroke-linecap="round"/></g><g class="hb-sway">${bow(132, 42, 0.68, '#ef2f46', '#5c0614')}</g>${flower(428, 136, 20, '#fff', '#ffd23b')}${heart(430, 50, 0.6, 'fill="#ef2f46" stroke="#8a0c24" stroke-width="3"')}`,
  },
  // Energia amaldiçoada: esferas azul e vermelha que se cruzam.
  'jujutsu-kaisen': {
    label: 'EXPANDIR', size: 48, x: 240, y: 92, maxWidth: 270,
    textFill: ['#ffffff', '#d6c6ff'], textStroke: '#0a0418', strokeWidth: 11,
    frame: 'M40 92 74 46 120 54 160 36 240 48 330 34 366 54 410 44 440 92 408 140 364 130 326 150 240 138 156 150 118 132 72 140Z',
    plate: 'M54 92 80 58 122 66 162 48 240 60 328 46 364 66 404 56 426 92 402 128 362 118 324 138 240 126 158 138 120 120 78 128Z',
    metal: ['#8a6be0', '#3c2286', '#120636'], fill: ['#3d1f80', '#1c0c48', '#080318'],
    back: `<g class="hb-flicker"><path d="M66 92Q20 60 36 18 52 40 74 44ZM414 92Q460 60 444 18 428 40 406 44ZM80 130Q50 160 60 178 84 160 104 138ZM400 130Q430 160 420 178 396 160 376 138Z" fill="#6a3ff0" stroke="#160640" stroke-width="3"/></g>`,
    inside: `<g fill="none" stroke="#9a7bff" stroke-opacity=".45" stroke-width="3"><circle cx="240" cy="92" r="30"/><circle cx="240" cy="92" r="60"/><circle cx="240" cy="92" r="96"/><circle cx="240" cy="92" r="140"/></g><path d="M120 60 150 90 130 104 170 130M360 58 336 84 352 100 318 132" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2.5"/>`,
    front: `<g class="hb-pulse"><circle cx="70" cy="92" r="30" fill="#2f7bff" opacity=".45"/><circle cx="410" cy="92" r="30" fill="#ff2b3d" opacity=".45"/></g><circle cx="70" cy="92" r="19" fill="#4fb4ff" stroke="#fff" stroke-width="3.5"/><circle cx="410" cy="92" r="19" fill="#ff3d4f" stroke="#fff" stroke-width="3.5"/><path d="M60 92Q70 80 80 92 70 104 60 92M400 92Q410 80 420 92 410 104 400 92" fill="#fff"/>`,
  },
  // Capuz de bobo da corte com caveira rosa.
  kuromi: {
    label: 'TRAVESSURA', size: 44, x: 294, y: 98, maxWidth: 240,
    textFill: ['#ffffff', '#ffd3f0'], textStroke: '#2a0a44', strokeWidth: 10,
    frame: pill(48, 44, 396, 110, 48), plate: pill(59, 55, 374, 88, 37),
    metal: ['#5a4a6c', '#2c2038', '#0d0814'], fill: ['#c78bf0', '#9a4fd8', '#5e1fa0'],
    inside: `<path d="${range(9).map((i) => `M${150 + i * 36} 99l18-24 18 24-18 24z`).join('')}" fill="#2a0a44" opacity=".28"/>`,
    front: `<g stroke="#0d0814" stroke-width="4" stroke-linejoin="round"><path d="M58 78Q34 50 22 6 58 6 88 40Q96 36 106 40 134 6 172 6 158 50 136 78Q152 96 144 120 124 150 97 150 70 150 50 120 42 96 58 78Z" fill="#2c2038"/><path d="M60 98Q78 84 97 98 116 84 134 98 140 122 126 134 112 144 97 144 82 144 68 134 54 122 60 98Z" fill="#fff"/><g class="hb-blink" style="transform-origin:97px 114px" stroke="none"><ellipse cx="80" cy="114" rx="5.5" ry="8"/><ellipse cx="114" cy="114" rx="5.5" ry="8"/></g><path d="M88 128Q97 138 106 128" fill="none" stroke-width="3"/><circle cx="22" cy="8" r="9" fill="#ff7cc4"/><circle cx="172" cy="8" r="9" fill="#ff7cc4"/></g><g class="hb-pulse"><path d="M97 52Q114 52 114 66 112 74 106 75V82H88V75Q82 74 80 66 80 52 97 52Z" fill="#ff7cc4"/><circle cx="91" cy="66" r="4" fill="#2c2038"/><circle cx="103" cy="66" r="4" fill="#2c2038"/></g>${heart(424, 48, 0.8, 'fill="#ff7cc4" stroke="#2a0a44" stroke-width="3"')}${spark(410, 134, 10)}`,
  },
  // Capuz rosa de coelhinha, laço e margaridas.
  'my-melody': {
    label: 'QUE AMOR!', size: 54, x: 288, y: 98, maxWidth: 250,
    textFill: ['#ffffff', '#fff2f8'], textStroke: '#a63a72', strokeWidth: 10,
    frame: pill(46, 44, 398, 110, 52), plate: pill(57, 55, 376, 88, 41),
    metal: ['#ffffff', '#ffdcec', '#ea94bd'], fill: ['#ffc3dc', '#f994bf', '#dc6399'],
    inside: `${dots(150, 62, 34, 9, 4, 6, 'fill="#fff" opacity=".4"')}`,
    front: `<g stroke="#8c2c5c" stroke-width="4" stroke-linejoin="round"><path d="M56 84Q46 24 66 4 90 10 88 58H108Q116 14 148 18 168 38 148 50 134 56 138 84 156 104 144 128 124 152 97 152 70 152 50 128 40 104 56 84Z" fill="#ff8fbe"/><path d="M58 104Q66 80 97 80 128 80 136 104 142 124 126 136 112 144 97 144 82 144 68 136 52 124 58 104Z" fill="#fff"/><g class="hb-blink" style="transform-origin:97px 112px" stroke="none" fill="#3a1420"><ellipse cx="78" cy="112" rx="5.5" ry="8"/><ellipse cx="116" cy="112" rx="5.5" ry="8"/></g><ellipse cx="97" cy="120" rx="5" ry="4" fill="#ffd23b" stroke-width="2"/><path d="M88 128Q97 136 106 128" fill="none" stroke-width="3"/></g>${bow(62, 66, 0.44, '#7cc4f5', '#2c5c8c')}${flower(424, 52, 20, '#fff', '#ffd23b')}${flower(436, 140, 15, '#fff', '#ffd23b')}`,
  },
  // Raios verdes, onomatopeia e traje de herói.
  'my-hero-academia': {
    label: 'PLUS ULTRA!', size: 40, x: 250, y: 94, maxWidth: 290,
    textFill: ['#ffffff', '#fff36b'], textStroke: '#04241c', strokeWidth: 11,
    frame: 'M36 60 86 30 100 46 210 26 222 40 360 24 372 40 446 34 434 74 458 104 428 122 434 152 320 144 306 158 180 146 166 158 60 156 66 124 26 106 48 86Z',
    plate: 'M54 65 82 47 96 58 208 38 220 52 358 36 370 52 430 47 421 78 440 102 415 116 419 139 318 132 304 145 182 134 166 145 76 143 79 117 46 102 63 86Z',
    metal: ['#ffffff', '#e4e8ee', '#8c98a8'], fill: ['#22b07a', '#0c7a56', '#043f30'],
    inside: `${rays(240, 92, 260, 24, 'fill="#fff" opacity=".14"')}<path d="M40 128H460V136H40Z" fill="#e0202c"/>`,
    front: `<g class="hb-flicker">${bolt(66, 14, 1.1, 'fill="#8dffcb" stroke="#04241c" stroke-width="3"')}${bolt(420, 96, 1, 'fill="#8dffcb" stroke="#04241c" stroke-width="3"')}</g><g class="hb-flicker" style="animation-delay:.9s">${bolt(438, 8, 0.7, 'fill="#fff36b" stroke="#04241c" stroke-width="3"')}${bolt(52, 118, 0.7, 'fill="#fff36b" stroke="#04241c" stroke-width="3"')}</g>`,
  },
  // Bandana ninja: placa de metal com espiral, tecido azul.
  naruto: {
    label: 'TÔ CERTO!', size: 48, x: 288, y: 92, maxWidth: 232,
    textFill: ['#fff3a0', '#ff8f1a'], textStroke: '#17171c', strokeWidth: 10,
    frame: cut(58, 38, 366, 108, 16), plate: cut(70, 50, 342, 84, 11),
    metal: ['#ffffff', '#aab4c0', '#4e5a68'], fill: ['#e4eaf0', '#a9b4c0', '#6b7886'],
    back: `<path d="M0 60Q30 50 66 56V130Q30 136 4 128ZM414 56Q440 50 462 58L480 40 474 92 480 144 458 130Q440 136 414 130Z" fill="#1e3a78" stroke="#0a1838" stroke-width="3.5" stroke-linejoin="round" class="hb-cape"/>`,
    inside: `<g stroke="#fff" stroke-opacity=".5" stroke-width="2"><path d="M180 66 230 60M300 126 356 120M340 62 396 58M160 126 200 122"/></g>`,
    front: `<g fill="#4e5a68" stroke="#20262e" stroke-width="2"><circle cx="78" cy="60" r="5"/><circle cx="78" cy="124" r="5"/><circle cx="404" cy="60" r="5"/><circle cx="404" cy="124" r="5"/></g><circle cx="122" cy="92" r="35" fill="#ff8f1a" stroke="#17171c" stroke-width="4"/><path class="hb-draw" d="M122 92Q122 84 130 86 140 92 134 104 122 112 110 104 100 90 112 76 130 68 144 82" fill="none" stroke="#17171c" stroke-width="6" stroke-linecap="round"/>`,
  },
  // Chapéu de palha com fita vermelha sobre convés.
  'one-piece': {
    label: 'ZARPAR!', size: 70, x: 292, y: 96, maxWidth: 244, tracking: 1,
    textFill: ['#fffbe0', '#ffd45a'], textStroke: '#3a0a04', strokeWidth: 10,
    frame: 'M52 52Q140 40 240 50T448 46L442 96 450 144Q340 156 240 146T48 150L56 100Z', plate: 'M62 62Q140 51 240 61T436 57L431 96 438 134Q340 144 240 135T59 139L66 100Z',
    metal: ['#ffe08a', '#d29a2c', '#74480a'], fill: ['#e83a2c', '#b81414', '#6a0408'],
    inside: `<path d="M50 84H450M50 112H450" stroke="#3a0a04" stroke-opacity=".35" stroke-width="3"/><path d="M50 130Q90 116 130 130T210 130 290 130 370 130 450 130V160H50Z" fill="#2f9be0" opacity=".85"/>`,
    front: `<g class="hb-hang"><g stroke="#6b3f07" stroke-width="4" stroke-linejoin="round"><path d="M48 92Q44 28 94 24 144 28 142 92Z" fill="#ffd45a"/><path d="M45 74Q94 60 143 74V94Q94 82 46 94Z" fill="#d61a1a" stroke="#5c0408"/><path d="M14 94Q94 66 176 94 172 118 94 122 18 118 14 94Z" fill="#ffc83d"/></g><path d="M58 58Q74 48 94 48M60 44Q76 36 94 36M30 100Q94 84 160 100M40 110Q94 98 148 110" fill="none" stroke="#b8791a" stroke-width="2.5"/></g>`,
  },
  // Lua crescente, broche e laço.
  'sailor-moon': {
    label: 'Poder Lunar', size: 52, x: 288, y: 96, maxWidth: 250,
    textFill: ['#ffffff', '#fff0a0'], textStroke: '#3a1580', strokeWidth: 10,
    frame: pill(48, 40, 398, 112, 40), plate: pill(59, 51, 376, 90, 30),
    metal: ['#fff3b0', '#f2c23a', '#a07004'], fill: ['#ff8fc6', '#a858e0', '#3c3cb8'],
    inside: `<g fill="#fff">${range(20).map((i) => `<circle cx="${160 + ((i * 73) % 272)}" cy="${56 + ((i * 37) % 80)}" r="${1 + (i % 3) * 0.7}"/>`).join('')}</g>`,
    front: `${bow(96, 134, 0.95, '#ef2f5c', '#6e0626')}<circle cx="96" cy="86" r="52" fill="url(#METAL)" stroke="#7a5202" stroke-width="3.5"/><circle cx="96" cy="86" r="40" fill="#ff7cb4" stroke="#7a5202" stroke-width="3"/><path class="hb-pulse" d="M112 60A32 32 0 1 0 122 104 26 26 0 1 1 112 60Z" fill="#ffe98a" stroke="#a07004" stroke-width="2.5"/><g stroke="#7a5202" stroke-width="2"><circle cx="96" cy="38" r="8" fill="#ef2f3c"/><circle cx="144" cy="86" r="8" fill="#46b8f0"/><circle cx="48" cy="86" r="8" fill="#46c25a"/></g>${spark(122, 78, 13)}${spark(426, 52, 15, '#fff3b0', 0.4)}${spark(406, 132, 9, '#fff', 0.9)}`,
  },
  // Folha de guarda-chuva, bolotas e fuligens curiosas.
  totoro: {
    label: 'PASSEAR', size: 52, x: 286, y: 96, maxWidth: 246,
    textFill: ['#ffffff', '#f1ffc9'], textStroke: '#173d1c', strokeWidth: 10,
    frame: 'M50 60Q90 34 150 44T270 40 380 44 446 62Q456 96 442 130 400 154 340 146T220 150 110 148 48 130Q38 94 50 60Z',
    plate: 'M60 66Q96 46 150 55T270 51 380 55 436 69Q444 96 433 124 396 142 340 135T220 139 112 137 57 124Q49 94 60 66Z',
    metal: ['#c99a5e', '#8a5a2a', '#432408'], fill: ['#7cc85a', '#429a3c', '#1c5c28'],
    inside: `<g fill="none" stroke="#d8ffb0" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"><path d="${range(16).map((i) => `M${64 + i * 25} 142q-3-14 3-22M${72 + i * 25} 142q4-10 9-14`).join('')}"/></g>`,
    front: `<g class="hb-sway"><path d="M98 90Q104 132 92 164" fill="none" stroke="#1c5c28" stroke-width="7" stroke-linecap="round"/><path d="M98 14Q160 26 162 90 134 82 122 96 110 82 98 94 86 82 72 96 60 82 32 90 36 26 98 14Z" fill="#57b848" stroke="#173d1c" stroke-width="4" stroke-linejoin="round"/><path d="M98 18V92M98 40Q66 50 50 82M98 40Q130 50 146 82" fill="none" stroke="#bff09a" stroke-width="3"/></g><g class="hb-bounce">${[[416, 46, 17], [444, 62, 12]].map(([x, y, r]) => `<polygon points="${star(x, y, r, 0.78, 14)}" fill="#17171c"/><circle cx="${x - r * 0.3}" cy="${y}" r="${r * 0.26}" fill="#fff"/><circle cx="${x + r * 0.3}" cy="${y}" r="${r * 0.26}" fill="#fff"/><circle cx="${x - r * 0.26}" cy="${y}" r="${r * 0.11}"/><circle cx="${x + r * 0.26}" cy="${y}" r="${r * 0.11}"/>`).join('')}</g><g stroke="#432408" stroke-width="3" stroke-linejoin="round"><path d="M408 134Q408 158 424 164 440 158 440 134Z" fill="#d9a05a"/><path d="M402 136Q404 116 424 118 444 116 446 136Z" fill="#8a5a2a"/><path d="M424 118V108"/></g>`,
  },
  // Pirâmide dourada com olho e moldura de carta.
  'yu-gi-oh': {
    label: 'HORA DO DUELO', size: 40, x: 290, y: 92, maxWidth: 248,
    textFill: ['#fff8d0', '#f7c62e'], textStroke: '#1c0a3c', strokeWidth: 9,
    frame: cut(46, 36, 402, 112, 8), plate: cut(60, 50, 374, 84, 4),
    metal: ['#ffe58a', '#d2932a', '#6b3f07'], fill: ['#6a3cc0', '#3c1c86', '#1c0a48'],
    inside: `<g fill="none" stroke="#c9a2ff" stroke-opacity=".4" stroke-width="2.5"><circle cx="290" cy="92" r="58"/><circle cx="290" cy="92" r="78"/><polygon points="${star(290, 92, 78, 0.5, 6)}"/></g>`,
    front: `<g class="hb-bounce"><path d="M30 34H166L98 164Z" fill="url(#METAL)" stroke="#5c3806" stroke-width="4" stroke-linejoin="round"/><path d="M30 34 98 78 166 34M98 78V164" fill="none" stroke="#5c3806" stroke-width="3"/><path d="M98 34V24" stroke="#5c3806" stroke-width="5"/><circle cx="98" cy="16" r="9" fill="none" stroke="#d2932a" stroke-width="5"/><g class="hb-blink" style="transform-origin:98px 78px"><path d="M66 78Q98 50 130 78 98 102 66 78Z" fill="#fff3c0" stroke="#5c3806" stroke-width="4"/><circle cx="98" cy="77" r="10" fill="#5c3806"/></g><path d="M98 96V114M116 90Q124 104 136 98" fill="none" stroke="#5c3806" stroke-width="4" stroke-linecap="round"/></g><g fill="#ffe58a" stroke="#6b3f07" stroke-width="2"><circle cx="440" cy="44" r="6"/><circle cx="440" cy="140" r="6"/></g>${spark(414, 62, 12, '#e6d2ff')}`,
  },
  // Luva vermelha em soco com linhas de impacto.
  'one-punch-man': {
    label: 'UM SOCO!', size: 48, x: 296, y: 94, maxWidth: 240,
    textFill: ['#ffffff', '#fff2a0'], textStroke: '#17171c', strokeWidth: 11,
    frame: 'M70 46 440 34 452 64 442 92 456 124 440 150 70 144Z', plate: 'M80 57 432 45 440 66 430 92 443 122 433 139 80 133Z',
    metal: ['#ffffff', '#d8d8de', '#7c7c88'], fill: ['#ffdd3a', '#f7b90a', '#b87a00'],
    back: `<polygon class="hb-pulse" points="${star(94, 92, 92, 0.62, 16)}" fill="#fff" stroke="#17171c" stroke-width="3.5"/>`,
    inside: `${rays(94, 92, 420, 26, 'fill="#17171c" opacity=".16"')}<path d="M70 128H450V150H70Z" fill="#17171c"/>`,
    front: `<g class="hb-shake" stroke="#4a0408" stroke-width="4" stroke-linejoin="round"><path d="M20 78Q14 124 40 146L70 132 66 66Z" fill="#b30f18"/><path d="M58 58Q60 40 78 40 84 32 98 36 112 30 122 40 138 40 142 58 154 78 146 110 134 142 98 142 66 140 58 118Z" fill="#e8202a"/><path d="M78 42Q74 66 80 84M100 38Q96 62 102 84M122 42Q120 64 124 82" fill="none"/><path d="M58 88Q92 78 112 90 120 104 106 112 84 112 70 122" fill="#f2464e"/></g><path d="M130 54Q140 62 140 78" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>`,
  },
};
