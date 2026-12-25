import type { GameThemeSlug } from '../catalog';
import type { ButtonArt } from './art';
import { bolt, checker, crown, cut, dots, flame, heart, pill, range, rays, spark, star } from './shapes';

/** Botões dos jogos. Mesmas regras de `art.ts`. */
export const gameButtonArt: Record<GameThemeSlug, ButtonArt> = {
  // Tripulante de visor azul e alerta de emergência.
  'among-us': {
    label: 'REUNIÃO!', size: 60, x: 290, y: 94, maxWidth: 246, tracking: 1,
    textFill: ['#ffffff', '#ffe6e6'], textStroke: '#17171c', strokeWidth: 11,
    frame: cut(50, 40, 398, 110, 20), plate: cut(61, 51, 376, 88, 14),
    metal: ['#dfe7ef', '#8695a6', '#3a4653'], fill: ['#f2404a', '#c4121f', '#6a040c'],
    inside: `<path d="${range(12).map((i) => `M${40 + i * 38} 150l18-22h18l-18 22z`).join('')}" fill="#ffd21a"/><path d="M50 126H450" stroke="#17171c" stroke-width="4"/><g fill="#fff">${range(16).map((i) => `<circle cx="${160 + ((i * 83) % 270)}" cy="${56 + ((i * 29) % 62)}" r="${1 + (i % 2)}" opacity=".7"/>`).join('')}</g>`,
    front: `<g class="hb-bounce" stroke="#17171c" stroke-width="5" stroke-linejoin="round"><path d="M46 70H30Q24 72 24 84V114Q24 126 34 126H48Z" fill="#1c9fae"/><path d="M46 66Q48 20 96 20 142 20 144 68V146Q144 158 130 158H116Q106 158 106 148V138H86V148Q86 158 76 158H60Q46 158 46 146Z" fill="#38dfe0"/><path d="M48 112Q94 128 143 110V146Q144 156 130 156H116Q108 156 108 148V136H84V148Q84 156 76 156H60Q48 156 48 146Z" fill="#1c9fae" stroke="none"/><path d="M92 44H140Q156 46 156 62T140 80H92Q78 78 78 62T92 44Z" fill="#bfe9f7"/></g><path d="M94 54H128" stroke="#fff" stroke-width="7" stroke-linecap="round"/><g class="hb-flicker"><path d="M394 44V34Q394 16 414 16T434 34V44Z" fill="#ffd21a" stroke="#17171c" stroke-width="4"/></g>`,
  },
  // Insígnia de estrela, placa inclinada e contorno grosso.
  'brawl-stars': {
    label: 'PARTIU!', size: 64, x: 292, y: 94, maxWidth: 240, tracking: 1,
    textFill: ['#ffffff', '#ffffff'], textStroke: '#17171c', strokeWidth: 12,
    frame: 'M70 38 456 34 440 152 58 156Z', plate: 'M80 50 442 46 429 141 70 144Z',
    metal: ['#2c2c36', '#17171c', '#000000'], fill: ['#ffd93d', '#ffb30f', '#f07c00'],
    inside: `<path d="M60 50 460 40V74L60 80Z" fill="#fff" opacity=".28"/><path d="M250 40H330L300 160H220ZM360 40H390L360 160H330Z" fill="#fff" opacity=".16"/>`,
    front: `<g class="hb-pulse"><circle cx="96" cy="94" r="60" fill="#7a2be0" stroke="#17171c" stroke-width="6"/></g><circle cx="96" cy="94" r="47" fill="#a04dff"/><polygon points="${star(96, 96, 44, 0.52)}" fill="#ffd21a" stroke="#17171c" stroke-width="5" stroke-linejoin="round"/><path d="M96 58 104 82 96 90 86 82Z" fill="#fff" opacity=".7"/><polygon class="hb-twinkle" points="${star(436, 46, 22, 0.5)}" fill="#ff4a5c" stroke="#17171c" stroke-width="4" stroke-linejoin="round"/>`,
  },
  // Caixa de madeira, fruta e máscara de penas.
  'crash-bandicoot': {
    label: 'GIRAR!', size: 56, x: 292, y: 94, maxWidth: 236,
    textFill: ['#fff36b', '#ff9a1a'], textStroke: '#4a1002', strokeWidth: 11,
    frame: 'M54 42 446 38 450 152 50 154Z', plate: 'M72 58 430 55 433 136 69 138Z',
    metal: ['#e0a45a', '#a8662a', '#5a2e08'], fill: ['#c98444', '#965420', '#5a2c0a'],
    inside: `<path d="M60 84H440M60 110H440" stroke="#4a2206" stroke-width="3.5"/><path d="M190 50 240 142M400 50 350 142" stroke="#4a2206" stroke-opacity=".35" stroke-width="18"/>`,
    front: `<g fill="#5a2e08"><circle cx="438" cy="50" r="5"/><circle cx="440" cy="142" r="5"/></g><g class="hb-sway" stroke="#17171c" stroke-width="3" stroke-linejoin="round"><path d="M96 56Q72 30 78-6 100 12 98 54Z" fill="#46c25a"/><path d="M96 56Q96 20 116-4 128 24 102 56Z" fill="#ff4a5c"/><path d="M88 58Q52 44 44 12 76 18 94 52Z" fill="#ffd21a"/><path d="M104 58Q136 46 150 18 120 18 100 52Z" fill="#3f9fee"/></g><g stroke="#3a1a04" stroke-width="4" stroke-linejoin="round"><path d="M54 58Q96 42 140 58 150 110 124 146 96 166 70 146 44 110 54 58Z" fill="#b8702e"/><path d="M58 84 88 78 86 96 64 98ZM136 84 106 78 108 96 130 98Z" fill="#fff36b" class="hb-flicker"/><path d="M90 98 84 114H110L104 98Z" fill="#8a4a18"/><path d="M70 126H124L114 144H80Z" fill="#fff"/><path d="M83 126V144M97 126V144M111 126V144" stroke-width="3"/><path d="M58 70Q78 58 92 72M136 70Q116 58 102 72" fill="none" stroke="#e0202c" stroke-width="6"/></g>`,
  },
  // Feijãozinho colorido, balas e coroa.
  'fall-guys': {
    label: 'CAIR DENTRO!', size: 40, x: 288, y: 98, maxWidth: 252,
    textFill: ['#ffffff', '#fff6a0'], textStroke: '#5a1296', strokeWidth: 10,
    frame: pill(42, 42, 404, 112, 56), plate: pill(53, 53, 382, 90, 45),
    metal: ['#ffef6b', '#ffbf1a', '#d27400'], fill: ['#ff7ad0', '#f03fae', '#b0107c'],
    inside: `<path d="${range(8).map((i) => `M${130 + i * 46} 40h22l-46 120h-22z`).join('')}" fill="#38d0f0" opacity=".45"/>`,
    front: `<g class="hb-bounce" stroke="#5a1296" stroke-width="4" stroke-linejoin="round"><path d="M46 78Q48 24 96 24 144 24 146 78V120Q144 160 96 160 48 160 46 120Z" fill="#ffb52e"/><path d="M46 118Q96 134 146 118 146 160 96 160 48 160 46 118Z" fill="#ff5f8f"/><ellipse cx="96" cy="76" rx="36" ry="28" fill="#fff"/><g class="hb-blink" style="transform-origin:96px 76px" stroke="none" fill="#17171c"><ellipse cx="82" cy="76" rx="6" ry="14"/><ellipse cx="110" cy="76" rx="6" ry="14"/></g></g>${crown(96, 14, 0.62, 'fill="#ffe14a" stroke="#a06000" stroke-width="4"')}<g class="hb-spin" style="transform-origin:426px 52px"><circle cx="426" cy="52" r="18" fill="#fff" stroke="#5a1296" stroke-width="3"/><path d="M426 52V34A18 18 0 0 1 442 44ZM426 52 442 60A18 18 0 0 1 426 70ZM426 52 410 60A18 18 0 0 1 411 43Z" fill="#38d0f0"/></g>`,
  },
  // Ônibus com balão, tempestade roxa e queda livre.
  fortnite: {
    label: 'PULAR!', size: 68, x: 292, y: 94, maxWidth: 240, tracking: 2,
    textFill: ['#ffffff', '#ffffff'], textStroke: '#1c0a52', strokeWidth: 11,
    frame: 'M62 50 446 36 456 134 72 150Z', plate: 'M73 60 436 47 444 124 82 139Z',
    metal: ['#ffffff', '#c9d6ff', '#6b7cc8'], fill: ['#38b6ff', '#4a5cf0', '#7a22c8'],
    inside: `<path d="M150 40 200 40 160 160H110ZM250 40 264 40 224 160H210ZM340 40 400 40 360 160H300Z" fill="#fff" opacity=".13"/><path class="hb-flicker" d="M400 44 376 86 394 88 370 134M430 44 418 74 430 76 416 110" fill="none" stroke="#f0a2ff" stroke-width="4"/>`,
    front: `<g class="hb-bounce" stroke="#14083c" stroke-width="4" stroke-linejoin="round"><path d="M52 40Q56 2 98 0 142 2 146 40 136 64 116 78H82Q60 64 52 40Z" fill="#2f8bea"/><path d="M82 4Q72 40 88 78H110Q126 40 114 4 98-4 82 4Z" fill="#ffd21a"/><path d="M84 78 74 98M114 78 124 98" fill="none"/><path d="M38 98H148Q160 100 160 114V142H38Q30 142 30 130V108Q30 98 38 98Z" fill="#3f6cf0"/><path d="M44 106H66V122H44ZM74 106H96V122H74ZM104 106H126V122H104ZM134 106H154V122H134Z" fill="#bfe9ff" stroke-width="3"/><circle cx="60" cy="144" r="13" fill="#2c2c36"/><circle cx="130" cy="144" r="13" fill="#2c2c36"/></g><path d="M30 132H160" stroke="#ffd21a" stroke-width="4"/>`,
  },
  // Placa militar com chamas e mira.
  'free-fire': {
    label: 'BOOYAH!', size: 50, x: 288, y: 92, maxWidth: 246, tracking: 1,
    textFill: ['#fff7c4', '#ffae1a'], textStroke: '#1c0a02', strokeWidth: 10,
    frame: 'M80 38H440L458 60V108L430 146H70L48 122V66Z', plate: 'M85 49H434L447 65V104L424 135H75L59 117V71Z',
    metal: ['#7a828c', '#3c434c', '#14181d'], fill: ['#ff7a1a', '#cc2c0a', '#4a0a04'],
    inside: `<g opacity=".8">${[170, 226, 282, 338, 394].map((x, i) => flame(x, 118, 0.9 + (i % 2) * 0.35, `fill="${i % 2 ? '#ffb52e' : '#ff5a14'}" opacity=".6"`)).join('')}</g>`,
    front: `<g class="hb-flicker">${flame(96, 74, 1.7, 'fill="#ff4a14" stroke="#4a0a04" stroke-width="2.5"')}${flame(97, 92, 1.05, 'fill="#ffc22e"')}${flame(97, 108, 0.5, 'fill="#fff6c0"')}</g><g fill="none" stroke="#fff" stroke-width="4" opacity=".9"><circle cx="97" cy="96" r="28"/><path d="M97 56V80M97 112V136M57 96H81M113 96H137"/></g><g fill="#14181d" stroke="#7a828c" stroke-width="2"><circle cx="438" cy="68" r="4.5"/><circle cx="426" cy="124" r="4.5"/></g>`,
  },
  // Rosto cor-de-rosa e estrela de carona.
  kirby: {
    label: 'POYO!', size: 60, x: 282, y: 98, maxWidth: 234,
    textFill: ['#ffffff', '#fff3a0'], textStroke: '#a01458', strokeWidth: 11,
    frame: pill(48, 42, 388, 112, 56), plate: pill(59, 53, 366, 90, 45),
    metal: ['#fff6a8', '#ffcf2e', '#d28a00'], fill: ['#7ad4ff', '#4a9ff0', '#3a5cd0'],
    inside: `<g fill="#fff" opacity=".55">${range(9).map((i) => `<polygon points="${star(170 + i * 32, 62 + ((i * 47) % 74), 7 + (i % 3) * 2, 0.5)}"/>`).join('')}</g>`,
    front: `<g class="hb-bounce" stroke="#7c0a40" stroke-width="4"><ellipse cx="46" cy="112" rx="18" ry="14" fill="#ff9fc6"/><ellipse cx="146" cy="70" rx="18" ry="14" fill="#ff9fc6"/><circle cx="96" cy="92" r="56" fill="#ffa9cc"/><g class="hb-blink" style="transform-origin:96px 82px" stroke="none"><ellipse cx="80" cy="82" rx="8" ry="17" fill="#17171c"/><ellipse cx="112" cy="82" rx="8" ry="17" fill="#17171c"/><ellipse cx="80" cy="74" rx="4.5" ry="7" fill="#fff"/><ellipse cx="112" cy="74" rx="4.5" ry="7" fill="#fff"/><ellipse cx="80" cy="93" rx="5" ry="5" fill="#2f6cf0"/><ellipse cx="112" cy="93" rx="5" ry="5" fill="#2f6cf0"/></g><ellipse cx="62" cy="104" rx="10" ry="6" fill="#ff5f9a" stroke="none"/><ellipse cx="130" cy="104" rx="10" ry="6" fill="#ff5f9a" stroke="none"/><path d="M84 106Q96 104 108 106 106 126 96 126 86 126 84 106Z" fill="#c4122c" stroke-width="3"/></g><g class="hb-spin" style="transform-origin:428px 62px"><polygon points="${star(428, 62, 34, 0.55)}" fill="#ffe14a" stroke="#a06c00" stroke-width="4" stroke-linejoin="round"/></g>`,
  },
  // Fantasma no feixe da lanterna.
  'luigi-s-mansion': {
    label: 'BUUU!', size: 76, x: 282, y: 96, maxWidth: 240, tracking: 3,
    textFill: ['#f0ffd8', '#8af04a'], textStroke: '#0a1c14', strokeWidth: 11,
    frame: 'M58 46 90 34 100 46H400L412 34 444 46 438 92 446 146 410 156 398 144H102L92 156 54 146 64 92Z', plate: 'M69 55 88 48 96 57H404L414 48 433 55 427 92 434 138 413 143 402 133H98L89 143 66 138 75 92Z',
    metal: ['#a88a5a', '#5c4422', '#241806'], fill: ['#2c5c50', '#143a38', '#061c20'],
    inside: `<path class="hb-pulse" d="M460 92 150 40V146Z" fill="#fff6a0" opacity=".3"/><path d="M60 134Q140 116 220 134T400 134 460 130V160H60Z" fill="#8af0d0" opacity=".16"/>`,
    front: `<g class="hb-bounce"><path d="M96 16Q146 18 146 74 164 66 168 80 160 100 144 100 144 126 154 150 134 140 122 156 110 140 96 156 82 140 70 156 58 140 38 150 48 126 48 100 32 100 24 80 28 66 46 74 46 18 96 16Z" fill="#e4fbff" fill-opacity=".94" stroke="#4aa6c0" stroke-width="4" stroke-linejoin="round"/><path d="M62 58 86 70M130 58 106 70" stroke="#17303c" stroke-width="6" stroke-linecap="round"/><ellipse cx="78" cy="78" rx="6" ry="9" fill="#17303c"/><ellipse cx="114" cy="78" rx="6" ry="9" fill="#17303c"/><path d="M66 98Q96 112 126 98 122 132 96 134 70 132 66 98Z" fill="#17303c"/><path d="M76 102 82 114 88 105M104 105 110 114 116 102" fill="#fff"/><path d="M88 134Q86 116 98 114 110 118 104 136Z" fill="#ff6a8c"/></g>${crown(96, 14, 0.5, 'fill="#ffd23b" stroke="#7a4a00" stroke-width="4"')}`,
  },
  // Bloco de interrogação saltando sobre tijolos.
  'super-mario': {
    label: 'VAMOS NESSA!', size: 46, x: 290, y: 88, maxWidth: 250,
    textFill: ['#ffffff', '#ffe95a'], textStroke: '#17171c', strokeWidth: 11,
    frame: cut(46, 36, 402, 116, 10), plate: cut(57, 47, 380, 94, 6),
    metal: ['#ffe873', '#f5b50f', '#925c00'], fill: ['#f2453a', '#d01818', '#8a0608'],
    inside: `<path d="M50 118H450V150H50Z" fill="#c9692a"/><path d="M50 130H450M${range(11).map((i) => `${60 + i * 38} 118v12M${79 + i * 38} 130v12`).join('M')}" stroke="#5a2408" stroke-width="3"/><path d="M50 118H450" stroke="#46c22e" stroke-width="9"/>`,
    front: `<g class="hb-bounce"><rect x="46" y="44" width="98" height="98" rx="10" fill="#ffc22e" stroke="#5a2e00" stroke-width="5"/><path d="M52 136V52H138" fill="none" stroke="#fff3a0" stroke-width="6"/><g fill="#5a2e00"><circle cx="60" cy="58" r="4.5"/><circle cx="130" cy="58" r="4.5"/><circle cx="60" cy="128" r="4.5"/><circle cx="130" cy="128" r="4.5"/></g><path d="M78 80Q78 64 95 64 113 64 113 79 113 90 96 94V103" fill="none" stroke="#5a2e00" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M78 80Q78 64 95 64 113 64 113 79 113 90 96 94V103" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="96" cy="122" r="8" fill="#fff" stroke="#5a2e00" stroke-width="3.5"/></g><g class="hb-rise"><ellipse cx="95" cy="26" rx="12" ry="16" fill="#ffe14a" stroke="#925c00" stroke-width="3.5"/><path d="M95 18V34" stroke="#925c00" stroke-width="4"/></g>`,
  },
  // Semáforo de largada, pneu e bandeira.
  'mario-kart': {
    label: 'LARGADA!', size: 52, x: 284, y: 98, maxWidth: 250,
    textFill: ['#ffffff', '#fff3a0'], textStroke: '#0a2358', strokeWidth: 11,
    frame: 'M76 46H458L436 152H54Z', plate: 'M84 57H444L427 141H67Z',
    metal: ['#ffffff', '#c3ccd8', '#66717f'], fill: ['#3fa4f5', '#1c68d8', '#0c3590'],
    inside: `${checker(56, 118, 12, 33, 2, 'fill="#fff"')}<path d="M56 118H450" stroke="#17171c" stroke-width="3"/><path d="${range(33).filter((i) => i % 2 === 1).map((i) => `M${56 + i * 12} 118h12v12h-12z`).join('')}" fill="#17171c"/>`,
    front: `<g><path d="M66 10H126Q136 10 136 20V146Q136 156 126 156H66Q56 156 56 146V20Q56 10 66 10Z" fill="#2c2c36" stroke="#0a0a0e" stroke-width="4"/>${(['#ff3340', '#ffc81a', '#46d65a'] as const).map((c, i) => `<circle cx="96" cy="${38 + i * 45}" r="18" fill="#101014"/><circle class="hb-pulse" style="animation-delay:${i * 0.7}s" cx="96" cy="${38 + i * 45}" r="16" fill="${c}"/><ellipse cx="90" cy="${32 + i * 45}" rx="5" ry="3.5" fill="#fff" opacity=".8"/>`).join('')}</g><g class="hb-spin" style="transform-origin:438px 48px;animation-duration:2.6s"><circle cx="438" cy="48" r="27" fill="#17171c"/><circle cx="438" cy="48" r="22" fill="none" stroke="#50505c" stroke-width="4" stroke-dasharray="6 4"/><circle cx="438" cy="48" r="13" fill="#ffc81a" stroke="#7a5200" stroke-width="2.5"/><path d="M438 36V60M426 48H450" stroke="#7a5200" stroke-width="3"/></g>`,
  },
  // Ovo malhado e colinas verdes com olhinhos.
  'mario-world': {
    label: 'YOSHI!', size: 56, x: 286, y: 90, maxWidth: 240,
    textFill: ['#ffffff', '#eaffb0'], textStroke: '#0c3f14', strokeWidth: 11,
    frame: pill(46, 38, 400, 114, 32), plate: pill(57, 49, 378, 92, 22),
    metal: ['#ffe873', '#f2a41a', '#8f5200'], fill: ['#6cd0ff', '#3fa8f0', '#1c74c8'],
    inside: `<path d="M150 150Q170 96 206 96T262 150ZM330 150Q350 88 384 88T440 150Z" fill="#4cc83a" stroke="#0c3f14" stroke-width="3"/><path d="M240 150Q264 112 292 112T346 150Z" fill="#8fe04a" stroke="#0c3f14" stroke-width="3"/><g fill="#0c3f14"><ellipse cx="376" cy="118" rx="3" ry="8"/><ellipse cx="392" cy="118" rx="3" ry="8"/><ellipse cx="200" cy="122" rx="3" ry="7"/><ellipse cx="213" cy="122" rx="3" ry="7"/></g>`,
    front: `<g class="hb-shake"><path d="M96 14Q138 24 148 88 150 156 96 160 42 156 44 88 54 24 96 14Z" fill="#fff" stroke="#0c3f14" stroke-width="5"/><g fill="#46c23a"><path d="M66 44Q84 36 92 52 88 70 70 70 58 60 66 44Z"/><ellipse cx="122" cy="82" rx="17" ry="20"/><ellipse cx="78" cy="112" rx="18" ry="16"/><path d="M104 136Q124 126 134 136 122 152 106 154Z"/><ellipse cx="50" cy="86" rx="6" ry="12"/></g><path d="M62 78Q66 50 80 34" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/></g><g class="hb-bounce" stroke="#17171c" stroke-width="3.5"><path d="M412 66Q412 80 426 80T440 66Z" fill="#fff0cf"/><path d="M398 64Q396 34 426 32 456 34 454 64 426 74 398 64Z" fill="#f03038"/><circle cx="426" cy="48" r="9" fill="#fff" stroke="none"/><path d="M402 58Q410 50 408 44M450 58Q442 50 444 44" stroke="#fff" stroke-width="6"/></g>`,
  },
  // Bloco de grama e placa de pedra em pixels.
  minecraft: {
    label: 'CONSTRUIR', size: 46, x: 290, y: 94, maxWidth: 250,
    textFill: ['#ffffff', '#ffffa0'], textStroke: '#26262a', strokeWidth: 8,
    frame: 'M48 48H56V40H440V48H448V140H440V148H56V140H48Z', plate: 'M60 52H436V136H60Z',
    metal: ['#c4c4c4', '#6e6e6e', '#2c2c2c'], fill: ['#9a9a9a', '#7c7c7c', '#5a5a5a'],
    inside: `<path d="${range(46).map((i) => `M${60 + ((i * 7) % 47) * 8} ${52 + ((i * 5) % 11) * 8}h${8 * (1 + (i % 3))}v8h-${8 * (1 + (i % 3))}z`).join('')}" fill="#000" opacity=".13"/><path d="${range(30).map((i) => `M${60 + ((i * 11) % 47) * 8} ${52 + ((i * 3) % 11) * 8}h16v8h-16z`).join('')}" fill="#fff" opacity=".14"/><path d="M60 52H436V58H66V136H60Z" fill="#fff" opacity=".4"/>`,
    front: `<g class="hb-bounce"><path d="M44 40H148V148H44Z" fill="#8a5a34" stroke="#1c1006" stroke-width="5"/><path d="${range(26).map((i) => `M${44 + ((i * 5) % 8) * 13} ${79 + ((i * 3) % 5) * 13.6}h13v13.6h-13z`).join('')}" fill="#5c3a1c" opacity=".7"/><path d="M44 40H148V72H135V85H122V72H109V79H96V92H83V72H70V85H57V72H44Z" fill="#5cb83a"/><path d="${range(9).map((i) => `M${44 + ((i * 3) % 8) * 13} ${40 + (i % 2) * 13}h13v13h-13z`).join('')}" fill="#8fe05a" opacity=".8"/><path d="M44 40H148V148H44Z" fill="none" stroke="#1c1006" stroke-width="5"/></g>`,
  },
  // Labirinto neon, bolinhas e fantasma.
  'pac-man': {
    label: 'WAKA WAKA', size: 27, x: 272, y: 94, maxWidth: 240,
    textFill: ['#fff36b', '#ffd400'], textStroke: '#0a0a3c', strokeWidth: 7,
    frame: pill(40, 40, 404, 110, 20), plate: pill(48, 48, 388, 94, 14),
    metal: ['#5a7cff', '#2038f0', '#0c1690'], fill: ['#0a0a22', '#050514', '#000000'],
    inside: `<path d="${pill(56, 56, 372, 78, 9)}" fill="none" stroke="#2f4cff" stroke-width="3.5"/><g fill="#ffd9b0">${range(11).map((i) => `<circle cx="${166 + i * 22}" cy="124" r="3.6"/><circle cx="${166 + i * 22}" cy="66" r="3.6"/>`).join('')}</g>`,
    front: `<path d="M96 95 146 66A57 57 0 1 0 146 124Z" fill="#ffe01a" stroke="#8a6a00" stroke-width="3.5" stroke-linejoin="round"/><circle cx="104" cy="62" r="7" fill="#17171c"/><circle class="hb-twinkle" cx="150" cy="95" r="8" fill="#ffd9b0"/><g class="hb-bounce"><path d="M396 142V92Q396 58 426 58T456 92V142L446 132 436 142 426 132 416 142 406 132Z" fill="#ff2b3d" stroke="#6e040e" stroke-width="3"/><g fill="#fff"><ellipse cx="415" cy="90" rx="8" ry="10"/><ellipse cx="437" cy="90" rx="8" ry="10"/></g><circle cx="412" cy="92" r="4.5" fill="#2038f0"/><circle cx="434" cy="92" r="4.5" fill="#2038f0"/></g>`,
  },
  // Esfera de captura e faísca elétrica.
  pokemon: {
    label: 'VAI, PIKACHU!', size: 48, x: 290, y: 94, maxWidth: 244,
    textFill: ['#fff36b', '#ffcb05'], textStroke: '#1c3f94', strokeWidth: 12,
    frame: pill(46, 40, 400, 110, 55), plate: pill(57, 51, 378, 88, 44),
    metal: ['#ffffff', '#d2d8e2', '#808c9e'], fill: ['#ff5a50', '#e3221e', '#96080c'],
    inside: `<path d="M50 112H450V150H50Z" fill="#fff"/><path d="M50 110H450" stroke="#17171c" stroke-width="8"/><path d="M160 62H400" stroke="#fff" stroke-opacity=".4" stroke-width="6" stroke-linecap="round"/>`,
    front: `<g class="hb-shake"><circle cx="96" cy="95" r="58" fill="#fff" stroke="#17171c" stroke-width="5"/><path d="M38 95A58 58 0 0 1 154 95Z" fill="#ef2a2a" stroke="#17171c" stroke-width="5"/><path d="M38 95H154" stroke="#17171c" stroke-width="10"/><circle cx="96" cy="95" r="20" fill="#17171c"/><circle cx="96" cy="95" r="13" fill="#fff"/><circle class="hb-pulse" cx="96" cy="95" r="7" fill="#ff8a8a"/><path d="M58 72Q66 54 82 50" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"/></g><g class="hb-flicker">${bolt(430, 14, 1.15, 'fill="#ffe01a" stroke="#7a5200" stroke-width="3.5" stroke-linejoin="round"')}</g>`,
  },
  // Coroa com joias e joia azul em moldura dourada.
  'princesa-peach': {
    label: 'Ao castelo!', size: 52, x: 286, y: 98, maxWidth: 248,
    textFill: ['#ffffff', '#fff2c4'], textStroke: '#a8165e', strokeWidth: 10,
    frame: 'M58 48Q250 34 440 48 432 72 452 98 432 124 440 148 250 162 58 148Z', plate: 'M66 59Q250 46 426 59 421 76 438 98 421 120 426 137 250 150 66 137Z',
    metal: ['#fff3b0', '#f2c23a', '#a07004'], fill: ['#ffa6cf', '#f56aa8', '#cc3a80'],
    inside: `<path d="M60 134Q80 116 100 134T140 134 180 134 220 134 260 134 300 134 340 134 380 134 420 134 460 134V160H60Z" fill="#fff" opacity=".65"/>${dots(170, 62, 40, 7, 2, 4, 'fill="#fff" opacity=".6"')}`,
    front: `<circle cx="96" cy="98" r="55" fill="#ffd0e6" stroke="#a8165e" stroke-width="4"/><g class="hb-bounce">${crown(96, 92, 1.32, 'fill="#ffd23b" stroke="#8a5a00" stroke-width="3"')}<g stroke="#5c0a30" stroke-width="2.5"><circle cx="96" cy="102" r="9" fill="#ef2f46"/><circle cx="72" cy="104" r="7" fill="#3f9fee"/><circle cx="120" cy="104" r="7" fill="#3f9fee"/></g><g fill="#fff3b0" stroke="#8a5a00" stroke-width="2"><circle cx="51" cy="74" r="6"/><circle cx="96" cy="58" r="7"/><circle cx="141" cy="74" r="6"/></g></g>${heart(426, 52, 0.75, 'fill="#ef2f7c" stroke="#7c0a40" stroke-width="3" class="hb-pulse"')}${spark(150, 50, 13)}${spark(420, 134, 9, '#fff', 0.7)}`,
  },
  // Peças encaixáveis e cubo inclinado.
  roblox: {
    label: 'BORA JOGAR!', size: 44, x: 290, y: 96, maxWidth: 246,
    textFill: ['#ffffff', '#ffffff'], textStroke: '#17171c', strokeWidth: 10,
    frame: cut(46, 48, 402, 104, 6), plate: cut(56, 58, 382, 84, 4),
    metal: ['#f4f6f8', '#aab4c0', '#59636f'], fill: ['#38c24a', '#1c9634', '#0c5c1c'],
    back: `<g fill="#8f9aa8" stroke="#3a434d" stroke-width="3">${range(5).map((i) => `<rect x="${176 + i * 54}" y="32" width="32" height="22" rx="4"/>`).join('')}</g>`,
    inside: `<path d="M56 58H440V72H56Z" fill="#fff" opacity=".25"/>${range(6).map((i) => `<circle cx="${174 + i * 48}" cy="100" r="17" fill="#fff" opacity=".12"/>`).join('')}`,
    front: `<g class="hb-spin" style="transform-origin:94px 96px;animation-duration:14s"><path d="M52 34 156 58 136 158 32 138Z" fill="#e2261c" stroke="#17171c" stroke-width="5" stroke-linejoin="round"/><path d="M84 80 114 87 106 114 77 108Z" fill="#fff" stroke="#17171c" stroke-width="4" stroke-linejoin="round"/></g><g stroke="#3a434d" stroke-width="3"><rect x="410" y="122" width="24" height="24" fill="#ffd21a"/><rect x="432" y="138" width="20" height="20" fill="#2f8bea"/></g>`,
  },
  // Anel dourado, rastro azul e colina quadriculada.
  sonic: {
    label: 'ACELERAR!', size: 52, x: 280, y: 88, maxWidth: 250,
    textFill: ['#ffffff', '#ffe95a'], textStroke: '#0a1c70', strokeWidth: 11,
    frame: 'M104 38H464L430 148H60L76 112H48L64 76H86Z', plate: 'M111 49H449L422 137H76L87 101H64L71 87H94Z',
    metal: ['#ffffff', '#b8c8e4', '#50658c'], fill: ['#3f9bff', '#1458e0', '#0a2a96'],
    back: `<g class="hb-dash" stroke="#3f9bff" stroke-width="7" stroke-linecap="round"><path d="M4 56H52M-4 96H30M8 134H44"/></g>`,
    inside: `<path d="M50 116H460V122H50Z" fill="#46c83a"/><path d="M50 122H460V140H50Z" fill="#c4782e"/>${checker(50, 122, 10, 42, 2, 'fill="#7a4214"')}`,
    front: `<g class="hb-spin" style="transform-origin:98px 88px"><circle cx="98" cy="88" r="44" fill="none" stroke="#8a5a00" stroke-width="22"/><circle cx="98" cy="88" r="44" fill="none" stroke="#ffcf1a" stroke-width="15"/><path d="M62 66A42 42 0 0 1 96 44" fill="none" stroke="#fff8c0" stroke-width="6" stroke-linecap="round"/></g>${spark(128, 48, 17)}${spark(66, 126, 11, '#fff', 0.6)}${spark(436, 52, 13, '#fff3b0', 1)}`,
  },
  // Emblema cortado e explosão de luta.
  'smash-bros': {
    label: 'SMASH!', size: 48, x: 292, y: 94, maxWidth: 240, tracking: 1,
    textFill: ['#ffffff', '#ffd45a'], textStroke: '#17050a', strokeWidth: 11,
    frame: 'M70 40 452 48 440 90 456 140 72 150 50 96Z', plate: 'M77 51 437 58 428 90 441 130 79 139 62 96Z',
    metal: ['#ffffff', '#b4b8c2', '#4a4e5a'], fill: ['#ff8a1a', '#d8281a', '#5c0818'],
    inside: `${rays(94, 94, 420, 24, 'fill="#ffe14a" opacity=".2"')}`,
    front: `<g class="hb-pulse"><circle cx="96" cy="94" r="63" fill="#ffae1a" opacity=".5"/></g><circle cx="96" cy="94" r="56" fill="#f4f6fa" stroke="#17050a" stroke-width="5"/><path d="M80 38V150M38 110H154" stroke="#17050a" stroke-width="11"/>${spark(436, 44, 17, '#ffe14a')}${spark(424, 146, 12, '#fff', 0.6)}${flame(448, 104, 0.55, 'fill="#ffb52e" stroke="#7a1404" stroke-width="3" class="hb-flicker"')}`,
  },
  // Triângulos dourados, espada e placa verde.
  zelda: {
    label: 'AVENTURA', size: 44, x: 290, y: 88, maxWidth: 246, tracking: 1,
    textFill: ['#fffbe0', '#f4d26a'], textStroke: '#0a2c1c', strokeWidth: 9,
    frame: 'M58 40H438L452 54 444 90 452 126 438 140H58L44 126 52 90 44 54Z', plate: 'M62 50H434L441 58 433 90 441 122 434 130H62L55 122 63 90 55 58Z',
    metal: ['#fff0a6', '#d2a032', '#6b4a08'], fill: ['#2f9a5a', '#146a3e', '#063822'],
    inside: `<g fill="none" stroke="#f4d26a" stroke-opacity=".45" stroke-width="2.5"><path d="M160 62Q200 74 240 62T320 62 420 62M160 118Q200 106 240 118T320 118 420 118"/></g>`,
    front: `<g class="hb-pulse"><circle cx="98" cy="88" r="62" fill="#ffe98a" opacity=".4"/></g><path d="M98 22 156 124H40Z" fill="#6b4a08"/><g stroke="#6b4a08" stroke-width="3.5" stroke-linejoin="round" fill="#ffd84a"><path d="M98 26 125 73H71ZM71 73 98 120H44ZM125 73 152 120H98Z"/></g><path d="M98 32 116 66H98ZM71 80 90 114H71ZM125 80 144 114H125Z" fill="#fff6c0" opacity=".7"/><g><path d="M200 148H440L460 155 440 162H200Z" fill="#dff0fa" stroke="#26465c" stroke-width="2.5"/><path d="M206 155H440" stroke="#7fb4d0" stroke-width="2.5"/><path d="M204 134 190 146H168V164H190L204 176 208 155Z" fill="#3a4cc0" stroke="#141c5c" stroke-width="3" stroke-linejoin="round"/><path d="M136 149H170V161H136Z" fill="#2c7a4a" stroke="#0a2c1c" stroke-width="2.5"/><circle cx="196" cy="155" r="5" fill="#ffd84a"/></g>${spark(430, 52, 12, '#fff6c0')}`,
  },
};
