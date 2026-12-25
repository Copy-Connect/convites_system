import type { CartoonThemeSlug } from '../catalog';
import type { ButtonArt } from './art';
import { paw, pill, range, rays, star } from './shapes';

const flower = (x: number, y: number, r: number, petal: string, middle: string) =>
  `<g stroke="#1c1030" stroke-width="2">${range(5)
    .map((i) => {
      const a = (Math.PI * 2 * i) / 5 - Math.PI / 2;
      return `<circle cx="${(x + r * 0.62 * Math.cos(a)).toFixed(1)}" cy="${(y + r * 0.62 * Math.sin(a)).toFixed(1)}" r="${r * 0.44}" fill="${petal}"/>`;
    })
    .join('')}<circle cx="${x}" cy="${y}" r="${r * 0.34}" fill="${middle}"/></g>`;

/** Botões dos desenhos animados. Mesmas regras de `art.ts`. */
export const cartoonButtonArt: Record<CartoonThemeSlug, ButtonArt> = {
  // Orelhas em pé, manchas de pelo e rabinho abanando.
  bluey: {
    label: 'BRINCAR!', size: 60, x: 244, y: 100, maxWidth: 290,
    textFill: ['#ffffff', '#fff0c9'], textStroke: '#1e2f57', strokeWidth: 10,
    frame: pill(30, 42, 420, 116, 58), plate: pill(41, 53, 398, 94, 47),
    metal: ['#4a669c', '#2b4274', '#1b2a4f'], fill: ['#9bd6f5', '#6ab8e6', '#4695cc'],
    back: `<g stroke="#1b2a4f" stroke-width="4" stroke-linejoin="round"><path class="hb-sway" d="M424 74Q474 62 470 14 440 20 418 58Z" fill="#2b4274"/><path d="M74 66 82 4Q112 14 126 52ZM150 52 178 4Q202 22 198 58Z" fill="#2b4274"/><path d="M88 50 92 22Q106 32 112 50ZM162 50 178 22Q188 34 186 52Z" fill="#f2c48d"/></g>`,
    inside: `<g fill="#2f4a80" opacity=".85"><ellipse cx="70" cy="60" rx="50" ry="34"/><ellipse cx="388" cy="146" rx="62" ry="30"/></g><ellipse cx="210" cy="156" rx="120" ry="26" fill="#fbe3b4" opacity=".75"/>${paw(396, 78, 0.8, 'fill="#fff" opacity=".45"')}${paw(82, 116, 0.6, 'fill="#fff" opacity=".45"')}<path d="M80 62H400" stroke="#fff" stroke-opacity=".4" stroke-width="6" stroke-linecap="round"/>`,
  },
  // Esponja furadinha com camisa, gravata, calça e bolhas.
  'bob-esponja': {
    label: 'ESTOU PRONTO!', size: 46, x: 294, y: 80, maxWidth: 268,
    textFill: ['#ffffff', '#fffbd0'], textStroke: '#6b3a05', strokeWidth: 9,
    frame: 'M44 26Q70 14 96 24T150 22 204 24 258 20 312 24 366 24 430 24Q456 40 446 66T448 104 442 138Q438 160 408 160H74Q42 160 36 138T38 102 34 66 44 26Z',
    plate: 'M54 36Q76 26 100 34T152 32 206 34 260 30 314 34 366 34 422 34Q444 46 436 68T438 104 432 134Q428 150 404 150H78Q52 150 46 134T48 102 44 68 54 36Z',
    metal: ['#fff48a', '#d9b400', '#8a6a00'], fill: ['#fff35c', '#ffe21f', '#f0c400'],
    inside: `<g fill="#b9a200" opacity=".75"><ellipse cx="172" cy="44" rx="12" ry="8"/><ellipse cx="238" cy="106" rx="10" ry="6"/><ellipse cx="412" cy="58" rx="11" ry="15"/><ellipse cx="360" cy="42" rx="14" ry="6"/><ellipse cx="286" cy="42" rx="8" ry="5"/><ellipse cx="418" cy="102" rx="8" ry="6"/><ellipse cx="62" cy="102" rx="8" ry="6"/></g><path d="M20 114H460V134H20Z" fill="#fff"/><path d="M20 132H460V160H20Z" fill="#a8661f"/><g fill="#3b1d04"><path d="M60 138H112V143H60zM150 138H212V143H150zM268 138H330V143H268zM370 138H424V143H370z"/></g><path d="M212 114 240 128 268 114Z" fill="#fff" stroke="#8a6a00" stroke-width="2"/><path d="M232 120H248L252 146 240 158 228 146Z" fill="#e02430" stroke="#7a0a12" stroke-width="2"/>`,
    front: `<g stroke="#241a00" stroke-width="3" stroke-linecap="round"><path d="M66 46 60 34M80 41 80 28M94 46 100 34M110 46 104 34M124 41 124 28M138 46 144 34"/></g><g class="hb-blink" style="transform-origin:102px 70px" stroke="#241a00" stroke-width="3"><circle cx="80" cy="70" r="25" fill="#fff"/><circle cx="124" cy="70" r="25" fill="#fff"/><circle cx="86" cy="70" r="11" fill="#4bb3f0"/><circle cx="118" cy="70" r="11" fill="#4bb3f0"/><circle cx="86" cy="70" r="4" fill="#000"/><circle cx="118" cy="70" r="4" fill="#000"/></g>
      <g fill="#c9fbff" fill-opacity=".45" stroke="#fff" stroke-width="2"><circle class="hb-rise" cx="452" cy="120" r="10"/><circle class="hb-rise" style="animation-delay:.8s" cx="436" cy="138" r="6"/><circle class="hb-rise" style="animation-delay:1.5s" cx="28" cy="130" r="8"/></g>`,
  },
  // Corpo azul de bolinhas brancas, crista vermelha e rabo de penas.
  'galinha-pintadinha': {
    label: 'PÓ PÓ PÓ!', size: 58, x: 270, y: 98, maxWidth: 268,
    textFill: ['#ffffff', '#fff4b0'], textStroke: '#0b2f74', strokeWidth: 10,
    frame: pill(40, 38, 396, 120, 60), plate: pill(51, 49, 374, 98, 49),
    metal: ['#ffe56b', '#f7a81b', '#b35a00'], fill: ['#4fc0ff', '#1d8fe8', '#0c5fb8'],
    back: `<g class="hb-sway" stroke="#0b2f74" stroke-width="4"><ellipse cx="444" cy="62" rx="16" ry="42" transform="rotate(38 444 62)" fill="#ff4a5f"/><ellipse cx="456" cy="90" rx="15" ry="40" transform="rotate(74 456 90)" fill="#ffd43b"/><ellipse cx="430" cy="46" rx="15" ry="38" transform="rotate(10 430 46)" fill="#3fce6a"/></g><path class="hb-bounce" d="M58 50Q42 12 74 20 78-6 100 12 126-4 126 24 152 24 134 54Z" fill="#f0263c" stroke="#7d0716" stroke-width="4" stroke-linejoin="round"/>`,
    inside: `<g fill="#fff" opacity=".8">${range(4).flatMap((r) => range(13).map((c) => `<circle cx="${156 + c * 24 + (r % 2) * 12}" cy="${60 + r * 26}" r="4.6"/>`)).join('')}</g>`,
    front: `<circle cx="96" cy="88" r="50" fill="#38adf7" stroke="#0b2f74" stroke-width="4"/><g class="hb-blink" style="transform-origin:96px 74px"><ellipse cx="78" cy="74" rx="16" ry="20" fill="#fff" stroke="#0b2f74" stroke-width="3"/><ellipse cx="114" cy="74" rx="16" ry="20" fill="#fff" stroke="#0b2f74" stroke-width="3"/><circle cx="83" cy="77" r="8"/><circle cx="109" cy="77" r="8"/><circle cx="86" cy="73" r="3" fill="#fff"/><circle cx="112" cy="73" r="3" fill="#fff"/></g><path d="M74 100Q96 82 118 100 108 124 96 126 84 124 74 100Z" fill="#ffb01f" stroke="#8a4300" stroke-width="3" stroke-linejoin="round"/><path d="M76 101Q96 110 116 101" fill="none" stroke="#8a4300" stroke-width="3"/><path d="M88 126Q80 150 96 152 112 150 104 126Z" fill="#f0263c" stroke="#7d0716" stroke-width="3"/>`,
  },
  // Cápsula amarela com óculos, macacão jeans e banana.
  minions: {
    label: 'BANANA!', size: 56, x: 266, y: 78, maxWidth: 222,
    textFill: ['#ffffff', '#ffffff'], textStroke: '#1f2d4d', strokeWidth: 10,
    frame: pill(28, 28, 424, 132, 62), plate: pill(38, 38, 404, 112, 52),
    metal: ['#fff1a0', '#e0a80c', '#8a5c00'], fill: ['#ffe75a', '#ffd21f', '#f0ae00'],
    back: `<g fill="none" stroke="#17171c" stroke-width="4" stroke-linecap="round"><path class="hb-sway" d="M90 32Q86 10 66 4M100 30Q100 8 92-6M110 30Q114 8 126-4M120 32Q128 14 148 8"/></g>`,
    inside: `<path d="M20 58H460V82H20Z" fill="#17171c"/><path d="M20 114H460V160H20Z" fill="#2f6bb0"/><path d="M20 119H460" stroke="#ffd98a" stroke-width="2.5" stroke-dasharray="9 6"/><path d="M200 126H280V140Q280 152 240 152T200 140Z" fill="#23528c" stroke="#ffd98a" stroke-width="2" stroke-dasharray="6 4"/><g fill="#17171c"><circle cx="176" cy="131" r="6"/><circle cx="304" cy="131" r="6"/></g>`,
    front: `<circle cx="96" cy="72" r="46" fill="#7d8794" stroke="#2b3038" stroke-width="3"/><circle cx="96" cy="72" r="40" fill="#c9d1da"/><circle cx="96" cy="72" r="33" fill="#fff" stroke="#59626e" stroke-width="3"/><g class="hb-blink" style="transform-origin:96px 72px"><circle cx="102" cy="72" r="15" fill="#7a451b"/><circle cx="102" cy="72" r="7.5"/><circle cx="107" cy="66" r="4" fill="#fff"/></g><path d="M62 52A40 40 0 0 1 92 32" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
      <g transform="translate(14 0)"><g class="hb-hang"><path d="M432 18Q452 66 398 110 388 118 380 108 414 72 420 20Z" fill="#ffe94a" stroke="#6e4a00" stroke-width="3.5" stroke-linejoin="round"/><path d="M428 24Q438 66 390 108" fill="none" stroke="#d49a00" stroke-width="3"/><path d="M418 20 420 8 430 7 433 19Z" fill="#6e4a00"/></g></g>`,
  },
  // Cartola, bigode laranja e arco-íris em céu de estrelas.
  'mundo-bita': {
    label: 'VEM DANÇAR!', size: 54, x: 282, y: 98, maxWidth: 262,
    textFill: ['#ffffff', '#ffeaa8'], textStroke: '#3a1163', strokeWidth: 10,
    frame: pill(36, 44, 414, 114, 44), plate: pill(47, 55, 392, 92, 34),
    metal: ['#ffd977', '#ff8d1f', '#b04500'], fill: ['#a14be0', '#7327b8', '#471080'],
    back: `<g transform="translate(-26 0)" fill="none" stroke-width="9"><path d="M296 54A78 78 0 0 1 452 54" stroke="#f2384a"/><path d="M305 54A69 69 0 0 1 443 54" stroke="#ff9d1f"/><path d="M314 54A60 60 0 0 1 434 54" stroke="#ffe03d"/><path d="M323 54A51 51 0 0 1 425 54" stroke="#46cf62"/><path d="M332 54A42 42 0 0 1 416 54" stroke="#36a8f5"/></g>`,
    inside: `<g fill="#ffe27a">${range(15).map((i) => `<polygon class="${i % 3 ? '' : 'hb-twinkle'}" points="${star(160 + ((i * 83) % 270), 64 + ((i * 37) % 78), 4 + (i % 3) * 2, 0.45)}"/>`).join('')}</g>`,
    front: `<g stroke="#241036" stroke-width="3.5" stroke-linejoin="round"><circle cx="94" cy="100" r="46" fill="#ffd2ae"/><g class="hb-bounce"><path d="M62 64 56 2H132L126 64Z" fill="#33303d"/><path d="M61 50H127L126 64H62Z" fill="#8c3fd1"/><path d="M34 62Q94 48 154 62 156 76 94 74 32 76 34 62Z" fill="#33303d"/></g><g class="hb-blink" style="transform-origin:94px 92px" fill="#241036" stroke="none"><ellipse cx="78" cy="92" rx="5" ry="7"/><ellipse cx="110" cy="92" rx="5" ry="7"/></g><path d="M94 108Q78 98 62 110 48 120 38 108 40 134 66 132 86 132 94 120 102 132 122 132 148 134 150 108 140 120 126 110 110 98 94 108Z" fill="#ff8420"/><circle cx="94" cy="104" r="8" fill="#ffb48a"/></g>`,
  },
  // Distintivo de resgate com patinha, faixa e sirenes.
  'patrulha-canina': {
    label: 'EM AÇÃO!', size: 60, x: 296, y: 100, maxWidth: 256, tracking: 1,
    textFill: ['#ffffff', '#ffe25a'], textStroke: '#0a2354', strokeWidth: 10,
    frame: 'M100 38H432L456 62V130L432 154H100Z', plate: 'M100 49H427L445 67V125L427 143H100Z',
    metal: ['#ffffff', '#b8c4d6', '#5a6a84'], fill: ['#2f8bea', '#1660c0', '#0a3a86'],
    back: `<g stroke="#0a2354" stroke-width="3"><path class="hb-flicker" d="M206 40V28Q206 12 226 12T246 28V40Z" fill="#ff3344"/><path class="hb-flicker" style="animation-delay:1.3s" d="M346 40V28Q346 12 366 12T386 28V40Z" fill="#41c8ff"/></g>`,
    inside: `<path d="M100 128H450V146H100Z" fill="#e4263a"/><path d="M100 124H450" stroke="#fff" stroke-width="4"/><g stroke="#fff" stroke-opacity=".12" stroke-width="16"><path d="M330 30 250 170M390 30 310 170M450 30 370 170"/></g>`,
    front: `<path d="M96 6Q124 24 162 24 170 120 96 174 22 120 30 24 68 24 96 6Z" fill="url(#METAL)" stroke="#0a2354" stroke-width="3" stroke-linejoin="round"/><path d="M96 20Q122 34 150 35 154 112 96 158 38 112 42 35 70 34 96 20Z" fill="#e4263a" stroke="#7c0a18" stroke-width="2"/><path d="M96 20Q70 34 42 35 38 112 96 158Z" fill="#fff" opacity=".14"/>${paw(96, 88, 1.75, 'fill="#fff" class="hb-pulse"')}<g fill="#5a6a84"><circle cx="436" cy="72" r="4"/><circle cx="436" cy="120" r="4"/></g>`,
  },
  // Focinho rosa, céu com nuvem e pulo na poça de lama.
  'peppa-pig': {
    label: 'OINC, OINC!', size: 60, x: 282, y: 90, maxWidth: 270,
    textFill: ['#ffffff', '#fff2f6'], textStroke: '#a81f5c', strokeWidth: 10,
    frame: pill(34, 32, 412, 118, 56), plate: pill(45, 43, 390, 96, 45),
    metal: ['#ffffff', '#ffd3e2', '#ec7fa9'], fill: ['#ffb3cf', '#ff8db6', '#f0659a'],
    back: `<g fill="#ff9fc3" stroke="#d6447f" stroke-width="4"><ellipse cx="72" cy="28" rx="13" ry="24" transform="rotate(-16 72 28)"/><ellipse cx="116" cy="24" rx="13" ry="24" transform="rotate(10 116 24)"/></g><path d="M440 88Q474 90 468 66 458 54 450 68 450 86 476 80" fill="none" stroke="#ff8db6" stroke-width="7" stroke-linecap="round"/>`,
    inside: `<path d="M20 128Q60 112 110 124T220 122 330 124 460 118V170H20Z" fill="#8a5a34"/><path d="M20 136Q70 122 130 132T260 130 460 128" fill="none" stroke="#b98250" stroke-width="4"/><g fill="#fff" opacity=".35"><ellipse cx="220" cy="54" rx="26" ry="8"/><ellipse cx="370" cy="56" rx="34" ry="8"/></g>`,
    front: `<g stroke="#d6447f" stroke-width="4"><ellipse cx="96" cy="86" rx="48" ry="42" fill="#ffb3cf"/><ellipse class="hb-bounce" cx="96" cy="88" rx="30" ry="25" fill="#ff9fc3"/></g><g class="hb-bounce" fill="#c23270"><ellipse cx="86" cy="88" rx="5.5" ry="8"/><ellipse cx="106" cy="88" rx="5.5" ry="8"/></g>
      <g fill="#8a5a34" stroke="#5c3818" stroke-width="2"><circle class="hb-bounce" cx="420" cy="118" r="8"/><circle class="hb-bounce" style="animation-delay:.4s" cx="444" cy="138" r="6"/><circle class="hb-bounce" style="animation-delay:.7s" cx="42" cy="142" r="7"/><path d="M150 152Q150 142 178 144T240 142 312 144 340 152 312 162 240 162 176 162 150 152Z"/></g>`,
  },
  // Lataria da van do mistério: onda verde, flores laranja e medalha da coleira.
  'scooby-doo': {
    label: 'MISTÉRIO!', size: 60, x: 250, y: 92, maxWidth: 290,
    textFill: ['#fff36b', '#ff9a1f'], textStroke: '#2b0f52', strokeWidth: 11,
    frame: 'M50 40Q80 20 130 28T240 26 350 28 430 40Q458 60 452 92 458 126 430 144 400 158 350 152T240 154 130 152 50 144Q22 124 28 92 22 58 50 40Z',
    plate: 'M58 48Q86 32 132 39T240 37 348 39 422 48Q446 64 441 92 446 120 422 136 396 147 348 141T240 143 132 141 58 136Q34 120 39 92 34 64 58 48Z',
    metal: ['#c6f25c', '#7cc01c', '#3b6a06'], fill: ['#2fd3d0', '#1097a8', '#0a5c78'],
    inside: `<path d="M20 84Q80 44 150 78T290 80 460 62V112Q400 142 320 112T170 116 20 128Z" fill="#7d3cc9" opacity=".85"/><path d="M20 84Q80 44 150 78T290 80 460 62M20 128Q90 104 170 116T320 112 460 112" fill="none" stroke="#a6e32e" stroke-width="7"/>`,
    front: `<g class="hb-spin" style="transform-origin:62px 54px">${flower(62, 54, 34, '#ff8a1f', '#ffe14a')}</g><g class="hb-spin" style="transform-origin:424px 128px">${flower(424, 128, 32, '#ff8a1f', '#ffe14a')}</g>${flower(412, 44, 17, '#ff5fa2', '#fff')}${flower(76, 134, 17, '#ff5fa2', '#fff')}
      <g class="hb-hang"><path d="M240 138 262 156 240 178 218 156Z" fill="#ffd23b" stroke="#6b3f07" stroke-width="3" stroke-linejoin="round"/>${paw(240, 157, 0.42, 'fill="#6b3f07"')}</g>`,
  },
  // Coelho azul de pelúcia dando uma coelhada em estouro de gibi.
  'turma-da-monica': {
    label: 'COELHADA!', size: 58, x: 286, y: 94, maxWidth: 262,
    textFill: ['#ffffff', '#ffe95a'], textStroke: '#17171c', strokeWidth: 11,
    frame: 'M44 44 444 30 456 142 36 154Z', plate: 'M54 54 435 41 445 132 47 144Z',
    metal: ['#ffffff', '#ffffff', '#dcdce4'], fill: ['#ff4b4b', '#e2202c', '#a80d1a'],
    back: `<polygon class="hb-pulse" points="${star(98, 92, 104, 0.7, 13)}" fill="#ffdf2b" stroke="#17171c" stroke-width="4"/>`,
    inside: `<g fill="#7c0610" opacity=".5">${range(6).flatMap((r) => range(12).map((c) => `<circle cx="${440 - c * 13 - (r % 2) * 6}" cy="${48 + r * 18}" r="${Math.max(0.6, 6 - c * 0.48).toFixed(1)}"/>`)).join('')}</g>${rays(98, 92, 420, 20, 'fill="#fff" opacity=".13"')}`,
    front: `<g class="hb-shake" stroke="#17171c" stroke-width="4" stroke-linejoin="round"><g fill="#5ab4ee"><path d="M80 62Q50 34 46 2 74-6 92 24L98 54Z"/><path d="M104 56Q108 20 138 2 160 16 142 42 130 58 118 64Z"/><path d="M66 118Q52 156 78 164 98 166 98 146 98 166 118 164 144 156 130 118Z"/><circle cx="98" cy="90" r="42"/></g><path d="M62 12Q74 20 82 44M136 16Q122 26 114 48" fill="none" stroke="#2a78b4" stroke-width="5" stroke-linecap="round"/><g class="hb-blink" style="transform-origin:98px 82px" stroke-width="2.5"><ellipse cx="84" cy="82" rx="9" ry="13" fill="#fff"/><ellipse cx="112" cy="82" rx="9" ry="13" fill="#fff"/><circle cx="87" cy="84" r="3.6"/><circle cx="109" cy="84" r="3.6"/></g><path d="M80 104Q98 118 116 104" fill="none"/><path d="M91 109H105V121H91Z" fill="#fff" stroke-width="2.5"/><path d="M98 109V121" stroke-width="2"/></g>
      <polygon class="hb-twinkle" points="${star(440, 34, 22, 0.5, 8)}" fill="#ffdf2b" stroke="#17171c" stroke-width="3"/>`,
  },
};
