import type { DisneyThemeSlug } from '../catalog';
import type { ButtonArt } from './art';
import { bow, bubbles, checker, crown, cut, dots, flower, heart, pill, range, rays, spark, star } from './shapes';

/** Botões dos temas da Disney. Mesmas regras de `art.ts`. */
export const disneyButtonArt: Record<DisneyThemeSlug, ButtonArt> = {
  // Escamas, concha lilás e cauda de sereia.
  'a-pequena-sereia': {
    label: 'Nadar!', size: 68, x: 274, y: 94, maxWidth: 250,
    textFill: ['#ffffff', '#ffe3f2'], textStroke: '#0a4a52', strokeWidth: 10,
    frame: pill(40, 40, 396, 114, 57), plate: pill(51, 51, 374, 92, 46),
    metal: ['#fff0b8', '#e2ab4a', '#8a5a12'], fill: ['#43d9c0', '#12a095', '#066066'],
    back: `<g class="hb-sway"><path d="M414 104Q446 88 444 56 414 44 412 10 440 12 452 36 462 10 480 14 482 48 458 58 466 96 440 122Z" fill="#1fb89a" stroke="#0a4a52" stroke-width="4" stroke-linejoin="round"/></g>`,
    inside: `<g fill="none" stroke="#c9ffe9" stroke-opacity=".32" stroke-width="2"><path d="${range(5).flatMap((r) => range(20).map((c) => `M${c * 22 + (r % 2) * 11 + 20} ${50 + r * 18}a11 13 0 0 0 22 0`)).join('')}"/></g>`,
    front: `<g stroke="#5a2a7c" stroke-width="3.5" stroke-linejoin="round"><path d="M96 142Q40 132 38 84 46 58 62 60 68 38 86 44 96 28 106 44 124 38 130 60 146 58 154 84 152 132 96 142Z" fill="#b98af0"/><path d="M96 136 62 62M96 136 86 46M96 136 106 46M96 136 130 62" fill="none"/><path d="M76 138 96 124 116 138 110 152H82Z" fill="#9a63dc"/></g><circle class="hb-twinkle" cx="96" cy="118" r="10" fill="#fff" stroke="#e2c4ff" stroke-width="3"/>${bubbles([[408, 128, 8], [390, 138, 5], [168, 136, 5]])}`,
  },
  // Rosa encantada na redoma e moldura dourada.
  'a-bela-e-a-fera': {
    label: 'DANÇAR', size: 52, x: 284, maxWidth: 256, tracking: 1,
    textFill: ['#fff8d0', '#f4c64a'], textStroke: '#0c1a4a', strokeWidth: 9,
    frame: 'M70 42Q90 30 120 38H400Q430 30 446 46 440 66 456 94 440 122 446 142 430 156 400 150H120Q90 158 70 146Z',
    plate: 'M76 54Q96 42 124 49H398Q424 43 435 54 430 72 444 94 430 116 435 134 424 145 398 139H124Q96 146 76 134Z',
    metal: ['#fff2ad', '#dba22c', '#7a4a06'], fill: ['#2f56b8', '#1a3482', '#0c1a4a'],
    inside: `${rays(284, 94, 220, 18, 'fill="#ffe08a" opacity=".12"')}<path d="M160 60Q200 72 240 60T320 60 400 60M160 128Q200 116 240 128T320 128 400 128" fill="none" stroke="#f4c64a" stroke-opacity=".6" stroke-width="2.5"/>`,
    front: `<path d="M44 142V72Q44 14 94 14T144 72V142Z" fill="#cfe9ff" fill-opacity=".32" stroke="#e8f6ff" stroke-width="3.5"/><path d="M94 134Q90 104 96 74M94 112Q74 112 68 98 86 94 94 108M95 98Q112 96 118 82 102 80 95 94" fill="#3fa552" stroke="#1c6330" stroke-width="3"/><g class="hb-pulse"><path d="M94 80Q68 76 70 52 72 36 82 42 92 28 104 40 118 36 120 54 118 78 94 80Z" fill="#e0243f" stroke="#7c0618" stroke-width="3"/><path d="M82 44Q84 62 96 62 108 60 106 46M78 58Q86 74 100 72" fill="none" stroke="#7c0618" stroke-width="2.5"/></g><path d="M34 142H154L146 160H42Z" fill="url(#METAL)" stroke="#5c3806" stroke-width="3"/><circle cx="94" cy="11" r="6" fill="#ffd45a" stroke="#5c3806" stroke-width="2"/><path d="M58 76Q58 40 74 30" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>${spark(424, 60, 12, '#fff3b0')}${spark(400, 134, 8, '#fff3b0', 0.6)}`,
  },
  // Tapete voador com franjas e a lâmpada soltando fumaça.
  aladdin: {
    label: 'FAZER PEDIDO', size: 44, x: 290, y: 98, maxWidth: 250,
    textFill: ['#fff6bd', '#ffc52e'], textStroke: '#35085c', strokeWidth: 9,
    frame: 'M64 50Q150 34 240 48T440 42L450 142Q350 156 240 144T52 150Z',
    plate: 'M74 60Q150 46 240 59T430 53L438 133Q350 145 240 133T64 139Z',
    metal: ['#ffe27a', '#e09a16', '#8a4d02'], fill: ['#a62bd0', '#6a1496', '#3a0a60'],
    back: `<g class="hb-sway" stroke="#ffc52e" stroke-width="4" stroke-linecap="round"><path d="M440 48 466 38M444 72 472 68M446 96 474 98M448 120 474 128M450 140 468 154"/></g>`,
    inside: `<path d="${range(9).map((i) => `M${44 + i * 48} 98l24-34 24 34-24 34z`).join('')}" fill="none" stroke="#ff5fa8" stroke-opacity=".5" stroke-width="3"/><path d="M60 64Q150 50 240 63T440 57M60 135Q150 122 240 129T440 129" fill="none" stroke="#2fd3e0" stroke-width="5"/>`,
    front: `<path class="hb-sway" d="M44 84Q10 66 26 40 40 22 24 4 58 14 54 40 48 60 62 78Z" fill="#7fe3ff" opacity=".85" stroke="#1d7fb8" stroke-width="2.5"/><g stroke="#7a4300" stroke-width="3.5" stroke-linejoin="round"><path d="M126 84Q164 70 158 100 152 122 120 116" fill="none" stroke="#7a4300" stroke-width="13"/><path d="M126 84Q164 70 158 100 152 122 120 116" fill="none" stroke="#ffc52e" stroke-width="7"/><path d="M34 78Q52 92 64 88 78 74 96 74 122 76 130 92 126 124 92 130 62 128 50 104 40 98 34 78Z" fill="#ffc52e"/><path d="M74 78Q94 56 114 78Z" fill="#ffdf6b"/><path d="M74 128H112L122 146H64Z" fill="#e09a16"/></g><circle cx="94" cy="60" r="6" fill="#e0243f" stroke="#7a4300" stroke-width="2.5"/>${spark(74, 98, 11)}${spark(420, 66, 10, '#fff3b0', 0.5)}`,
  },
  // Maçã vermelha, laço e as cores do vestido.
  'branca-de-neve': {
    label: 'Espelho Meu', size: 46, x: 286, maxWidth: 254,
    textFill: ['#ffffff', '#fff0a8'], textStroke: '#0d2159', strokeWidth: 9,
    frame: pill(44, 38, 400, 114, 26), plate: pill(55, 49, 378, 92, 17),
    metal: ['#fff1a6', '#eab726', '#8a5f04'], fill: ['#3d74d8', '#1f49a8', '#0f2a6c'],
    inside: `<path d="M40 126Q80 108 120 126T200 126 280 126 360 126 440 126V150H40Z" fill="#ffd53a"/><path d="M40 134Q80 116 120 134T200 134 280 134 360 134 440 134" fill="none" stroke="#c98f06" stroke-width="2.5"/><g fill="#e0243f">${[180, 236, 292, 348, 404].map((x) => `<path d="M${x} 49l9 16-9 12-9-12z"/>`).join('')}</g>`,
    front: `<g stroke="#5c0612" stroke-width="4" stroke-linejoin="round"><path d="M96 54Q60 32 44 62 32 98 60 132 78 152 96 142 114 152 132 132 160 98 148 62 132 32 96 54Z" fill="#e0243f"/><path d="M96 54Q92 34 104 18" fill="none" stroke="#5a3410" stroke-width="7" stroke-linecap="round"/><path class="hb-sway" d="M104 34Q122 8 148 20 138 44 104 34Z" fill="#4cc14a" stroke="#1c6320"/></g><path d="M58 70Q62 54 76 54" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"/>${bow(424, 44, 0.62, '#e0243f', '#5c0612')}`,
  },
  // Asa do traje espacial com luzes e botão de laser.
  'buzz-lightyear': {
    label: 'AO INFINITO!', size: 42, x: 280, y: 86, maxWidth: 262,
    textFill: ['#ffffff', '#c9ff9a'], textStroke: '#2a0f5c', strokeWidth: 9,
    frame: 'M90 36H404L470 58 456 112 404 152H90L40 126V62Z', plate: 'M94 47H401L457 66 446 106 400 141H94L51 119V69Z',
    metal: ['#ffffff', '#d2dae6', '#7d8aa0'], fill: ['#8a46d8', '#5a22a4', '#32106a'],
    inside: `<path d="M50 116H460V150H50Z" fill="#6fd32c"/><path d="M50 114H460" stroke="#fff" stroke-width="4"/><path d="${range(9).map((i) => `M${170 + i * 32} 122h16l-10 20h-16z`).join('')}" fill="#fff" opacity=".85"/><g fill="#fff">${range(18).map((i) => `<circle cx="${150 + ((i * 89) % 290)}" cy="${54 + ((i * 31) % 52)}" r="${1 + (i % 3) * 0.6}"/>`).join('')}</g>`,
    front: `<circle cx="92" cy="94" r="56" fill="url(#METAL)" stroke="#2a0f5c" stroke-width="3.5"/><circle cx="92" cy="94" r="43" fill="#6fd32c" stroke="#2f6b06" stroke-width="3"/><circle class="hb-pulse" cx="92" cy="94" r="28" fill="#ff2b3d" stroke="#7a0512" stroke-width="3.5"/><path d="M76 84Q82 74 94 74" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><g class="hb-flicker"><circle cx="452" cy="62" r="8" fill="#ff2b3d" stroke="#7a0512" stroke-width="2.5"/><circle cx="444" cy="118" r="8" fill="#6fd32c" stroke="#2f6b06" stroke-width="2.5"/></g>`,
  },
  // Lataria vermelha, raio amarelo, bandeira quadriculada e pneu girando.
  carros: {
    label: 'KATCHAU!', size: 54, x: 290, y: 94, maxWidth: 252, tracking: 1,
    textFill: ['#fffbd0', '#ffc21a'], textStroke: '#5c0008', strokeWidth: 10,
    frame: 'M100 40H458L432 148H76Z', plate: 'M106 51H444L423 137H86Z',
    metal: ['#ffffff', '#b9c2cc', '#5a626c'], fill: ['#ff4030', '#d8140f', '#8a0408'],
    back: `<g class="hb-dash" stroke="#ffc21a" stroke-width="6" stroke-linecap="round"><path d="M6 62H44M0 92H30M10 122H40"/></g>`,
    inside: `<path d="M120 112 250 78 236 100 460 66V92L262 122 276 104 120 140Z" fill="#ffc21a" opacity=".9"/>${checker(396, 48, 13, 6, 8, 'fill="#fff" opacity=".85"')}<path d="M100 60H440" stroke="#fff" stroke-opacity=".5" stroke-width="5"/>`,
    front: `<circle cx="92" cy="96" r="54" fill="#1a1a1e" stroke="#000" stroke-width="3"/><g class="hb-spin" style="transform-origin:92px 96px"><circle cx="92" cy="96" r="48" fill="none" stroke="#3c3c44" stroke-width="5" stroke-dasharray="9 6"/><circle cx="92" cy="96" r="34" fill="#ff3324" stroke="#ffc21a" stroke-width="4"/><path d="${range(5).map((i) => { const a = (Math.PI * 2 * i) / 5; return `M92 96L${(92 + 30 * Math.cos(a)).toFixed(1)} ${(96 + 30 * Math.sin(a)).toFixed(1)}`; }).join('')}" stroke="#d2dae2" stroke-width="9" stroke-linecap="round"/><circle cx="92" cy="96" r="9" fill="#1a1a1e"/></g>`,
  },
  // Relógio à beira da meia-noite, fita azul e pó de brilho.
  cinderela: {
    label: 'Ir ao baile', size: 66, x: 288, y: 96, maxWidth: 250,
    textFill: ['#ffffff', '#dff2ff'], textStroke: '#1a3f86', strokeWidth: 9,
    frame: 'M60 40Q240 22 440 40 428 66 456 96 428 126 440 150 240 166 60 150Z', plate: 'M66 51Q240 34 424 51 416 70 440 96 416 122 424 139 240 154 66 139Z',
    metal: ['#ffffff', '#c3dcf5', '#6f94c4'], fill: ['#8fccfb', '#5a9fe6', '#2f69ba'],
    inside: `<path d="M60 128Q120 104 180 128T300 128 420 128 460 128V160H60Z" fill="#fff" opacity=".28"/><g fill="#fff">${range(22).map((i) => `<circle cx="${160 + ((i * 71) % 270)}" cy="${52 + ((i * 43) % 90)}" r="${1 + (i % 3)}" opacity=".8"/>`).join('')}</g>`,
    front: `<circle cx="94" cy="94" r="57" fill="url(#METAL)" stroke="#1a3f86" stroke-width="3"/><circle cx="94" cy="94" r="45" fill="#fffbe8" stroke="#1a3f86" stroke-width="3"/><path d="${range(12).map((i) => { const a = (Math.PI * i) / 6; return `M${(94 + 37 * Math.cos(a)).toFixed(1)} ${(94 + 37 * Math.sin(a)).toFixed(1)}L${(94 + 42 * Math.cos(a)).toFixed(1)} ${(94 + 42 * Math.sin(a)).toFixed(1)}`; }).join('')}" stroke="#1a3f86" stroke-width="4"/><path d="M94 94V60M94 94 86 70" stroke="#1a3f86" stroke-width="6" stroke-linecap="round"/><circle cx="94" cy="94" r="6" fill="#1a3f86"/>${crown(94, 24, 0.78, 'fill="#ffdf6b" stroke="#a06a00" stroke-width="3"')}${spark(426, 54, 16)}${spark(404, 132, 11, '#fff', 0.6)}${spark(160, 56, 9, '#fff', 1.1)}`,
  },
  // Cinco esferas de memória, uma para cada emoção.
  'divertida-mente': {
    label: 'QUE ALEGRIA!', size: 48, x: 240, y: 80, maxWidth: 340,
    textFill: ['#fffde0', '#ffe22e'], textStroke: '#2a0a5e', strokeWidth: 10,
    frame: pill(30, 26, 420, 124, 40), plate: pill(41, 37, 398, 102, 31),
    metal: ['#e6c6ff', '#9a5be0', '#4a1c92'], fill: ['#7a3fd8', '#4c1fa6', '#260b66'],
    inside: `${rays(240, 90, 260, 22, 'fill="#ffe22e" opacity=".12"')}<path d="M40 126Q140 108 240 126T440 126V150H40Z" fill="#160440" opacity=".5"/>`,
    front: `${([['#ffd81a', '#a87a00', 96], ['#2f8bea', '#0c3f86', 168], ['#ef2f2a', '#7a0608', 240], ['#8f4ad8', '#3c1070', 312], ['#46c24a', '#14601a', 384]] as Array<[string, string, number]>).map(([c, d, x], i) => `<g class="hb-bounce" style="animation-delay:${i * 0.2}s"><circle cx="${x}" cy="140" r="25" fill="${c}" stroke="${d}" stroke-width="3.5"/><ellipse cx="${x - 8}" cy="130" rx="8" ry="5" fill="#fff" opacity=".85"/><path d="M${x - 10} 148Q${x} ${[158, 140, 141, 148, 154][i]} ${x + 10} 148" fill="none" stroke="${d}" stroke-width="3.5" stroke-linecap="round"/></g>`).join('')}`,
  },
  // Porta mágica acesa, borboletas e flores do vale.
  encanto: {
    label: 'ABRIR PORTA', size: 48, x: 288, maxWidth: 250,
    textFill: ['#fff9cf', '#ffcf3d'], textStroke: '#0f3f4a', strokeWidth: 10,
    frame: 'M56 44Q100 32 150 42T260 40 360 42 444 44Q452 92 444 146 400 156 350 148T240 150 130 148 56 146Z',
    plate: 'M66 55Q104 44 152 53T260 51 360 53 434 54Q441 92 434 136 398 145 350 137T240 139 130 137 66 136Z',
    metal: ['#ffd98a', '#c9762a', '#6b3208'], fill: ['#22b8b0', '#0d8088', '#064a5a'],
    inside: `<path d="${range(14).map((i) => `M${40 + i * 30} 140l15-16 15 16z`).join('')}" fill="#ff5f8f"/><path d="${range(14).map((i) => `M${40 + i * 30} 50l15 14 15-14z`).join('')}" fill="#ffb52e"/>`,
    front: `<path d="M44 156V72Q44 14 96 14T148 72V156Z" fill="#8a4a1c" stroke="#3a1a04" stroke-width="4"/><g class="hb-pulse"><path d="M56 154V74Q56 26 96 26T136 74V154Z" fill="#ffd94a"/></g><path d="M66 154V76Q66 38 96 38T126 76V154Z" fill="#c9762a" stroke="#6b3208" stroke-width="3"/><path d="M96 40V152M68 92H124" stroke="#6b3208" stroke-width="3"/><circle cx="106" cy="104" r="5" fill="#fff3b0"/>
      <g class="hb-sway" stroke="#6b3208" stroke-width="2.5" stroke-linejoin="round"><path d="M420 48Q398 18 388 40 390 58 420 52 450 58 452 40 442 18 420 48Z" fill="#ffb52e"/><path d="M420 52Q404 64 408 74 418 76 420 56 422 76 432 74 436 64 420 52Z" fill="#ffd94a"/></g>${flower(410, 140, 20, '#ff5f8f', '#ffe14a')}${flower(440, 128, 15, '#8f5ae0', '#ffe14a')}${flower(160, 146, 16, '#ffb52e', '#fff')}`,
  },
  // Placa de gelo lapidado e floco girando.
  frozen: {
    label: 'LIVRE ESTOU', size: 46, x: 286, maxWidth: 252,
    textFill: ['#ffffff', '#cdefff'], textStroke: '#123c7a', strokeWidth: 9,
    frame: 'M66 60 104 30 160 44 220 26 290 42 350 24 410 42 452 66 440 96 458 126 406 148 340 162 270 146 200 164 130 148 74 138 56 96Z',
    plate: 'M76 66 108 42 162 56 221 38 291 54 350 37 404 53 438 72 428 96 443 120 402 137 340 150 270 134 200 152 132 137 82 128 67 96Z',
    metal: ['#ffffff', '#b8e4fa', '#5c9fd0'], fill: ['#8fdcff', '#3fa4e4', '#1c5cb0'],
    inside: `<path d="M108 42 180 96 82 128ZM221 38 260 90 180 96ZM350 37 330 96 260 90ZM438 72 330 96 402 137ZM200 152 180 96 270 134ZM340 150 330 96 270 134Z" fill="#fff" opacity=".17"/><path d="M108 42 180 96 221 38 260 90 350 37 330 96 438 72M82 128 180 96 200 152 260 90 270 134 330 96 340 150" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2"/>`,
    front: `<g class="hb-spin" style="transform-origin:94px 94px" stroke-linecap="round" fill="none">${['stroke="#1c5cb0" stroke-width="12"', 'stroke="#fff" stroke-width="6"'].map((a) => `<path ${a} d="${range(6).map((i) => { const t = (Math.PI * i) / 3; const p = (r: number, o = 0) => `${(94 + r * Math.cos(t + o)).toFixed(1)} ${(94 + r * Math.sin(t + o)).toFixed(1)}`; return `M94 94L${p(56)}M${p(34)}L${p(48, 0.36)}M${p(34)}L${p(48, -0.36)}M${p(18)}L${p(28, 0.5)}M${p(18)}L${p(28, -0.5)}`; }).join('')}"/>`).join('')}</g>${spark(424, 44, 15)}${spark(444, 132, 10, '#fff', 0.7)}<path d="M150 146 157 172 164 149M236 154 243 178 250 150M312 154 318 174 325 157" fill="#e4f7ff" stroke="#5c9fd0" stroke-width="2"/>`,
  },
  // Orelhas redondas, calção vermelho com botões brancos.
  mickey: {
    label: 'VEM BRINCAR!', size: 48, x: 240, y: 98, maxWidth: 330,
    textFill: ['#ffffff', '#fff3a0'], textStroke: '#17171c', strokeWidth: 11,
    frame: pill(32, 46, 416, 112, 54), plate: pill(43, 57, 394, 90, 43),
    metal: ['#ffe873', '#f5b90f', '#a06c00'], fill: ['#ff4a3d', '#e01a1a', '#96070d'],
    back: `<g class="hb-bounce"><circle cx="96" cy="38" r="36" fill="#17171c"/><circle cx="384" cy="38" r="36" fill="#17171c"/><circle cx="88" cy="28" r="11" fill="#fff" opacity=".16"/><circle cx="376" cy="28" r="11" fill="#fff" opacity=".16"/></g>`,
    inside: `<path d="M40 40H440V74Q340 62 240 74 140 62 40 74Z" fill="#17171c"/><ellipse cx="240" cy="142" rx="150" ry="14" fill="#fff" opacity=".12"/>`,
    front: `<g fill="#fff" stroke="#b9b9c4" stroke-width="2.5"><ellipse cx="66" cy="112" rx="11" ry="16"/><ellipse cx="414" cy="112" rx="11" ry="16"/></g><path d="M196 152Q240 172 284 152" fill="none" stroke="#a06c00" stroke-width="4" stroke-linecap="round"/>`,
  },
  // Laço de bolinhas sobre placa cor-de-rosa.
  minnie: {
    label: 'QUE FOFO!', size: 52, x: 284, y: 98, maxWidth: 256,
    textFill: ['#ffffff', '#ffe6f1'], textStroke: '#8c0f4e', strokeWidth: 10,
    frame: pill(40, 42, 404, 112, 50), plate: pill(51, 53, 382, 90, 39),
    metal: ['#ffffff', '#ffc4dc', '#dc5f97'], fill: ['#ff8fbd', '#f4568f', '#c92368'],
    back: `<circle cx="52" cy="36" r="27" fill="#17171c"/><circle cx="142" cy="36" r="27" fill="#17171c"/>`,
    inside: `${dots(150, 58, 30, 11, 4, 5.5, 'fill="#fff" opacity=".45"')}<path d="M40 140Q60 126 80 140T120 140 160 140 200 140 240 140 280 140 320 140 360 140 400 140 440 140V160H40Z" fill="#fff" opacity=".85"/>`,
    front: `<g class="hb-sway">${bow(97, 82, 1.28, '#ff3f86', '#7c0a40')}<g fill="#fff"><circle cx="58" cy="70" r="6"/><circle cx="68" cy="92" r="5"/><circle cx="50" cy="94" r="4.5"/><circle cx="136" cy="70" r="6"/><circle cx="126" cy="92" r="5"/><circle cx="144" cy="94" r="4.5"/></g></g>${heart(428, 46, 0.8, 'fill="#ff3f86" stroke="#7c0a40" stroke-width="3" class="hb-pulse"')}`,
  },
  // Onda viva e o coração verde em espiral, em madeira entalhada.
  moana: {
    label: 'NAVEGAR', size: 58, x: 286, y: 92, maxWidth: 252,
    textFill: ['#fff7d6', '#ffcf6b'], textStroke: '#05364e', strokeWidth: 10,
    frame: 'M52 52 90 36 440 42 454 90 440 146 88 154 50 134 42 92Z', plate: 'M62 60 93 47 432 53 443 90 431 135 92 143 60 127 53 92Z',
    metal: ['#d9a062', '#94592a', '#4a2508'], fill: ['#35cfe2', '#0e92b8', '#04527c'],
    inside: `<path d="M40 130Q80 100 120 126T200 124 280 126 360 124 450 122V160H40Z" fill="#8ff2f0" opacity=".55"/><path d="M40 140Q80 118 120 138T200 136 280 138 360 136 450 134V160H40Z" fill="#fff" opacity=".55"/>`,
    front: `<path d="${range(10).map((i) => `M${168 + i * 28} 46l9 8 9-8M${168 + i * 28} 148l9-8 9 8`).join('')}" fill="none" stroke="#ffe3b8" stroke-opacity=".7" stroke-width="2.5"/><circle cx="96" cy="94" r="56" fill="#94592a" stroke="#4a2508" stroke-width="4"/><circle class="hb-pulse" cx="96" cy="94" r="43" fill="#7dffb4" opacity=".6"/><circle cx="96" cy="94" r="38" fill="#1fb872" stroke="#0a5c36" stroke-width="3.5"/><path d="M96 96Q96 86 105 88 116 94 108 108 94 118 80 106 70 88 86 72 108 62 124 80" fill="none" stroke="#d6ffe8" stroke-width="6" stroke-linecap="round"/><path d="M418 160Q470 150 462 104 446 86 432 104 430 116 442 114 438 138 400 146Z" fill="#8ff2f0" stroke="#05364e" stroke-width="3" class="hb-sway"/>`,
  },
  // Chapéu verde, colete e bolsos sobre laranja vivo.
  pateta: {
    label: 'A-HYUCK!', size: 60, x: 278, y: 98, maxWidth: 264,
    textFill: ['#ffffff', '#fff2a0'], textStroke: '#4a1f02', strokeWidth: 10,
    frame: 'M46 50Q140 36 240 48T446 44Q458 96 440 150 340 160 240 150T42 154Q34 100 46 50Z', plate: 'M56 60Q140 47 240 59T436 55Q446 96 431 140 340 149 240 139T52 143Q45 100 56 60Z',
    metal: ['#8fdc5a', '#3f9a26', '#1a5208'], fill: ['#ffab3d', '#f57f12', '#b84a00'],
    inside: `<path d="M40 50H150L122 160H40Z" fill="#2a2a32" opacity=".88"/><path d="M400 50H450V160H372Z" fill="#2a2a32" opacity=".88"/><path d="M160 134H360" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-dasharray="9 7"/>`,
    front: `<g class="hb-hang"><g stroke="#123c04" stroke-width="4" stroke-linejoin="round"><path d="M52 88Q50 22 96 14 142 24 138 88Z" fill="#5cc23a"/><path d="M34 86Q96 66 156 86 162 104 96 108 30 104 34 86Z" fill="#46a828"/><path d="M52 78Q96 62 139 78L139 88Q96 74 52 88Z" fill="#17171c"/></g><path d="M66 60Q68 34 88 28" fill="none" stroke="#d2ffc0" stroke-width="6" stroke-linecap="round" opacity=".8"/></g><g fill="#ffd23b" stroke="#7a4a00" stroke-width="2.5"><circle cx="92" cy="126" r="8"/><circle cx="420" cy="96" r="8"/><circle cx="414" cy="126" r="8"/></g>`,
  },
  // Gola de marinheiro, gravata vermelha e ondas.
  'pato-donald': {
    label: 'QUÁ QUÁ!', size: 58, x: 286, y: 94, maxWidth: 252,
    textFill: ['#ffffff', '#ffef8a'], textStroke: '#0a2358', strokeWidth: 10,
    frame: pill(42, 40, 402, 112, 34), plate: pill(53, 51, 380, 90, 24),
    metal: ['#ffef85', '#f7bd12', '#a87200'], fill: ['#3f95ea', '#1a62c4', '#0b3680'],
    inside: `<path d="M50 118H440M50 130H440" stroke="#ffd52e" stroke-width="5"/><path d="M40 62Q60 48 80 62T120 62 160 62 200 62 240 62 280 62 320 62 360 62 400 62 440 62" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="4"/>`,
    front: `<g class="hb-bounce"><g stroke="#0a2358" stroke-width="4" stroke-linejoin="round"><path d="M44 78Q34 34 88 24 142 14 154 46 160 66 146 80Z" fill="#2f86e4"/><path d="M42 76Q96 60 150 76L148 94Q96 78 46 94Z" fill="#17335f"/><path d="M140 40Q166 26 176 44 168 50 178 62 158 72 146 56Z" fill="#17171c"/></g><path d="M62 54Q70 36 92 34" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/></g>${bow(96, 128, 0.88, '#e8242e', '#6e0610')}<path d="M424 58Q444 50 452 62 440 74 426 70Z" fill="#ff9f1f" stroke="#8a4700" stroke-width="3" stroke-linejoin="round"/><circle cx="414" cy="54" r="17" fill="#fff" stroke="#0a2358" stroke-width="3"/><circle cx="418" cy="52" r="4.5" fill="#17171c"/>`,
  },
  // Lanterna flutuante e trança dourada contornando a placa.
  rapunzel: {
    label: 'Brilhar', size: 68, x: 282, y: 96, maxWidth: 250, tracking: 1,
    textFill: ['#fffbe0', '#ffdc6b'], textStroke: '#3d1168', strokeWidth: 10,
    frame: pill(46, 38, 396, 116, 40), plate: pill(60, 52, 368, 88, 28),
    metal: ['#ffe98a', '#eebb34', '#a06a08'], fill: ['#b06be0', '#7a35b6', '#451478'],
    inside: `<g fill="#ffe27a" opacity=".8">${range(13).map((i) => `<path d="M${160 + ((i * 67) % 260)} ${58 + ((i * 41) % 70)}h7l2 10h-11z"/>`).join('')}</g>`,
    front: `<path d="${range(19).map((i) => `M${84 + i * 18} 45q9-9 18 0q-9 9-18 0M${84 + i * 18} 147q9-9 18 0q-9 9-18 0`).join('')}" fill="#ffe98a" stroke="#a06a08" stroke-width="2.5"/><g class="hb-bounce"><circle class="hb-pulse" cx="94" cy="88" r="62" fill="#ffd45a" opacity=".35"/><path d="M58 34Q94 18 130 34L120 138Q94 148 68 138Z" fill="#ffb42e" stroke="#7a4300" stroke-width="3.5" stroke-linejoin="round"/><path d="M64 38Q94 26 124 38L116 132Q94 140 72 132Z" fill="#ffe08a"/><g transform="translate(94 84)" fill="#8a35c4">${range(8).map((i) => `<path transform="rotate(${i * 45})" d="M0-8Q7-18 0-30-7-18 0-8Z"/>`).join('')}<circle r="8" fill="#f57f12"/></g></g>${flower(428, 50, 19, '#ff8fc4', '#ffe14a')}${flower(442, 138, 15, '#fff', '#ffe14a')}`,
  },
  // Pôr do sol na savana, juba e pegada na pedra.
  'o-rei-leao': {
    label: 'HAKUNA MATATA', size: 42, x: 292, y: 92, maxWidth: 246,
    textFill: ['#fffbd0', '#ffc02e'], textStroke: '#3d0d02', strokeWidth: 9,
    frame: 'M46 62 80 38 170 46 250 34 340 44 420 36 456 66 446 102 456 134 412 152 320 146 230 156 130 148 70 154 40 124 50 92Z',
    plate: 'M57 67 84 50 171 57 251 45 340 55 416 47 443 71 434 102 442 128 408 141 320 135 230 145 131 137 74 143 53 120 61 92Z',
    metal: ['#e0b27a', '#a06a34', '#4f2c0c'], fill: ['#ffb02e', '#ee5a1a', '#7c1408'],
    inside: `<circle class="hb-pulse" cx="380" cy="118" r="46" fill="#ffe46b" opacity=".75"/><path d="M40 132Q140 118 250 130T460 124V160H40Z" fill="#2a0a04"/><path d="M404 128V98Q380 100 366 90 390 76 408 80 430 72 448 88 434 98 412 98V128Z" fill="#2a0a04"/>`,
    front: `<polygon points="${star(96, 94, 64, 0.8, 16)}" fill="#8a2f0c" stroke="#3d0d02" stroke-width="3.5"/><g stroke="#3d0d02" stroke-width="3"><circle cx="66" cy="62" r="13" fill="#f2a63c"/><circle cx="126" cy="62" r="13" fill="#f2a63c"/><circle cx="96" cy="94" r="41" fill="#ffbf52"/><path d="M96 98Q74 98 74 114 84 128 96 120 108 128 118 114 118 98 96 98Z" fill="#fff0cf"/><path d="M86 96H106L96 108Z" fill="#5a1c08"/></g><g class="hb-blink" style="transform-origin:96px 84px"><ellipse cx="80" cy="84" rx="5" ry="7"/><ellipse cx="112" cy="84" rx="5" ry="7"/></g><path d="M96 108V116" stroke="#3d0d02" stroke-width="3"/>`,
  },
  // Orelhas azuis, hibisco e onda de surfe.
  stitch: {
    label: 'OHANA!', size: 70, x: 262, y: 98, maxWidth: 270, tracking: 1,
    textFill: ['#ffffff', '#ffd9ec'], textStroke: '#14246b', strokeWidth: 11,
    frame: pill(50, 44, 380, 114, 57), plate: pill(61, 55, 358, 92, 46),
    metal: ['#7fb2ff', '#2f62cc', '#142f7c'], fill: ['#4fc4f2', '#2483d6', '#123f98'],
    back: `<g stroke="#14246b" stroke-width="4" stroke-linejoin="round"><path class="hb-sway" d="M92 60Q50 44 22 4 4 30 14 62 22 78 34 78 30 96 60 104Z" fill="#3f77e0"/><path class="hb-sway" d="M388 60Q430 44 458 4 476 30 466 62 458 78 446 78 450 96 420 104Z" fill="#3f77e0"/><path d="M78 66Q44 48 26 22 20 44 30 62 46 84 64 88ZM402 66Q436 48 454 22 460 44 450 62 434 84 416 88Z" fill="#e889c0" stroke="none"/></g>`,
    inside: `<path d="M60 134Q100 104 140 130T220 128 300 130 380 128 430 126V160H60Z" fill="#c9f6ff" opacity=".6"/><path d="M60 144Q100 122 140 142T220 140 300 142 380 140 430 138V160H60Z" fill="#fff" opacity=".7"/>`,
    front: `${flower(100, 72, 36, '#ff4f8f', '#ffe14a')}<path d="M100 72Q114 60 122 40" fill="none" stroke="#ffe14a" stroke-width="5" stroke-linecap="round"/>${flower(396, 138, 24, '#ff9f3d', '#fff3a0')}<path d="M70 104Q58 118 74 126 90 118 84 104Z" fill="#46b85a" stroke="#14501f" stroke-width="2.5"/>`,
  },
  // Papel de parede de nuvens e a bola com estrela.
  'toy-story': {
    label: 'VAMOS LÁ!', size: 50, x: 290, y: 94, maxWidth: 250,
    textFill: ['#fff36b', '#ffd21a'], textStroke: '#c0121c', strokeWidth: 11,
    frame: cut(44, 40, 402, 112, 12), plate: cut(55, 51, 380, 90, 8),
    metal: ['#ffe873', '#f2b111', '#965f00'], fill: ['#6cc6ff', '#3f9fee', '#2273c8'],
    inside: `<g fill="#fff" opacity=".92">${[[190, 66], [300, 60], [400, 70], [240, 132], [352, 130], [428, 126]].map(([x, y]) => `<path d="M${x - 24} ${y + 8}a10 10 0 0 1 4-18 14 14 0 0 1 26-2 11 11 0 0 1 18 8 8 8 0 0 1-2 12z"/>`).join('')}</g>`,
    front: `<g class="hb-spin" style="transform-origin:94px 96px"><circle cx="94" cy="96" r="54" fill="#ffd21a" stroke="#17335f" stroke-width="4"/><path d="M41 86A54 54 0 0 1 147 86Q94 70 41 86ZM41 106A54 54 0 0 0 147 106Q94 122 41 106Z" fill="#2273c8" stroke="#17335f" stroke-width="3"/><polygon points="${star(94, 96, 32, 0.45)}" fill="#e8242e" stroke="#7a0610" stroke-width="3"/></g><path d="M62 66Q72 54 86 52" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/>`,
  },
  // Tábua de madeira, corda e estrela de xerife.
  woody: {
    label: 'YEE-HAW!', size: 50, x: 290, y: 96, maxWidth: 246,
    textFill: ['#fff3c4', '#ffc74a'], textStroke: '#3a1a04', strokeWidth: 10,
    frame: 'M48 48 120 42 126 50 250 42 440 48 448 62 442 90 452 132 436 148 300 144 290 152 130 146 50 150 42 120 50 96 40 66Z',
    plate: 'M58 58 118 53 124 60 250 53 434 58 437 66 431 92 440 128 430 137 302 133 288 141 130 135 59 139 53 118 61 96 51 70Z',
    metal: ['#c98a4a', '#8a5222', '#40200a'], fill: ['#b87334', '#8c4e1c', '#5a2c0a'],
    inside: `<g fill="none" stroke="#40200a" stroke-opacity=".55" stroke-width="2.5"><path d="M50 74Q140 66 240 76T450 72M50 96Q150 104 250 94T450 98M50 118Q140 110 240 120T450 114"/><ellipse cx="370" cy="84" rx="16" ry="7"/><ellipse cx="370" cy="84" rx="8" ry="3"/></g>`,
    front: `<path class="hb-rope" d="M60 44H440M60 150H436" fill="none" stroke="#f0d49a" stroke-width="6" stroke-dasharray="9 4"/><g class="hb-twinkle"><polygon points="${star(94, 98, 62, 0.5)}" fill="url(#METAL)" stroke="#40200a" stroke-width="4" stroke-linejoin="round"/></g><polygon points="${star(94, 98, 52, 0.5)}" fill="#ffc62e" stroke="#8a5a04" stroke-width="3" stroke-linejoin="round"/><g fill="#ffe27a" stroke="#8a5a04" stroke-width="2.5">${range(5).map((i) => { const a = (Math.PI * 2 * i) / 5 - Math.PI / 2; return `<circle cx="${(94 + 57 * Math.cos(a)).toFixed(1)}" cy="${(98 + 57 * Math.sin(a)).toFixed(1)}" r="7"/>`; }).join('')}</g><circle cx="94" cy="98" r="17" fill="#ffe27a" stroke="#8a5a04" stroke-width="3"/><path d="M82 98Q78 90 86 90 90 94 98 92 104 88 106 94 102 106 92 104Z" fill="#8a5a04"/>`,
  },
};
