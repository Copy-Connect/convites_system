import type { SuperheroThemeSlug } from '../catalog';

/**
 * Arte vetorial dos botões de abertura. Cada tema tem silhueta, textura, frase e
 * animação próprias. Tudo é desenhado em um quadro de 480 x 180.
 *
 * Antes de usar acento em uma frase, confira se a fonte do tema tem o caractere.
 */
export type ButtonArt = {
  label: string;
  /** Tamanho da fonte e centro do texto dentro do quadro. */
  size: number;
  x?: number;
  y?: number;
  tracking?: number;
  /** Largura máxima do texto; a frase é reduzida se passar dela. */
  maxWidth: number;
  textFill: [string, string];
  textStroke: string;
  strokeWidth?: number;
  /** Contorno externo (moldura) e interno (placa). */
  frame: string;
  plate: string;
  metal: [string, string, string];
  fill: [string, string, string];
  /** Camadas: atrás da moldura, dentro da placa (recortada) e à frente da placa. */
  back?: string;
  inside?: string;
  front?: string;
  /** Substitui o texto padrão quando o tema pede um letreiro especial. */
  echo?: [string, string];
};

const range = (count: number) => Array.from({ length: count }, (_, index) => index);

const star = (cx: number, cy: number, r: number, inner = 0.4, points = 5) =>
  range(points * 2)
    .map((i) => {
      const angle = (Math.PI * i) / points - Math.PI / 2;
      const radius = i % 2 ? r * inner : r;
      return `${(cx + radius * Math.cos(angle)).toFixed(1)},${(cy + radius * Math.sin(angle)).toFixed(1)}`;
    })
    .join(' ');

const rays = (cx: number, cy: number, r: number, count: number, attrs: string) =>
  `<path ${attrs} d="${range(count)
    .map((i) => {
      const a = (Math.PI * 2 * i) / count;
      const b = a + Math.PI / count;
      return `M${cx} ${cy}L${(cx + r * Math.cos(a)).toFixed(0)} ${(cy + r * Math.sin(a)).toFixed(0)}L${(cx + r * Math.cos(b)).toFixed(0)} ${(cy + r * Math.sin(b)).toFixed(0)}Z`;
    })
    .join('')}"/>`;

/** Teia: fios saindo de um canto, ligados por arcos. */
const web = (cx: number, cy: number, r: number, from: number, to: number, attrs: string) => {
  const spokes = 6;
  const at = (i: number, radius: number) => {
    const angle = ((from + ((to - from) * i) / spokes) * Math.PI) / 180;
    return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)];
  };
  const p = ([x, y]: number[]) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  const lines = range(spokes + 1).map((i) => `M${cx} ${cy}L${p(at(i, r))}`);
  const arcs = [0.24, 0.44, 0.66, 0.9].flatMap((k) =>
    range(spokes).map((i) => `M${p(at(i, r * k))}Q${p(at(i + 0.5, r * k * 0.86))} ${p(at(i + 1, r * k))}`),
  );
  return `<path fill="none" ${attrs} d="${[...lines, ...arcs].join('')}"/>`;
};

const gem = (x: number, y: number, r: number, color: string, delay = 0) =>
  `<g class="hb-twinkle" style="animation-delay:${delay}s"><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.15}" fill="${color}" stroke="#2a1c05" stroke-width="2"/><ellipse cx="${x - r * 0.28}" cy="${y - r * 0.42}" rx="${r * 0.34}" ry="${r * 0.24}" fill="#fff" opacity=".85"/></g>`;

const bolt = (x: number, y: number, s: number, attrs: string) =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M14 0-10 34H4L-8 66 26 24H10L24 0Z" ${attrs}/>`;

export const buttonArt: Record<SuperheroThemeSlug, ButtonArt> = {
  // Placa submersa: escamas, ondas, bolhas e tridente dourado.
  aquaman: {
    label: 'MERGULHAR', size: 42, x: 262, maxWidth: 270, tracking: 1,
    textFill: ['#fffbd8', '#ffc93c'], textStroke: '#00354a',
    frame: 'M58 40Q90 22 130 34T210 32 290 32 370 32 430 40Q458 60 452 92 456 128 424 146 392 158 350 148T270 150 190 150 110 150Q70 158 46 140 26 118 34 90 30 58 58 40Z',
    plate: 'M66 50Q100 36 134 45T212 43 290 43 368 43 422 50Q443 66 440 92 442 120 416 134 388 144 350 137T270 139 190 139 112 139Q76 144 56 130 42 114 46 90 44 64 66 50Z',
    metal: ['#fff0a0', '#d79a1e', '#7a4a06'], fill: ['#19c6d8', '#047f9c', '#013a58'],
    inside: `<g fill="none" stroke="#7ff3ee" stroke-opacity=".28" stroke-width="2">${range(6)
      .map((r) => `<path d="${range(24).map((c) => `M${c * 22 + (r % 2) * 11 - 10} ${38 + r * 18}a11 13 0 0 0 22 0`).join('')}"/>`)
      .join('')}</g><path d="M30 122q26-16 52 0t52 0 52 0 52 0 52 0 52 0 52 0 52 0V160H30Z" fill="#00f0ff" opacity=".2"/>`,
    front: `<g class="hb-sway" fill="url(#METAL)" stroke="#5a3503" stroke-width="2.5" stroke-linejoin="round"><path d="M80 164V74H64Q50 72 50 54V28L42 34 53 8 64 34 58 29V52Q58 62 68 62H78V22L70 28 84 0 98 28 90 22V62H100Q110 62 110 52V29L104 34 115 8 126 34 118 28V54Q118 72 104 74H88V164L84 174Z"/></g>
      <g fill="#c9fbff" fill-opacity=".35" stroke="#e8ffff" stroke-width="1.6"><circle class="hb-rise" cx="410" cy="130" r="7"/><circle class="hb-rise" style="animation-delay:.7s" cx="428" cy="120" r="4.5"/><circle class="hb-rise" style="animation-delay:1.3s" cx="396" cy="134" r="3.5"/><circle class="hb-rise" style="animation-delay:1.8s" cx="150" cy="132" r="4"/></g>`,
  },
  // Painel de gibi "fora de registro": camadas ciano/magenta, retícula e estouro.
  aranhaverso: {
    label: 'SALTAR', size: 62, maxWidth: 270, tracking: 2, echo: ['#00eaff', '#ff1f8f'],
    textFill: ['#ffffff', '#fff27a'], textStroke: '#12051f',
    frame: 'M44 46 214 26 226 34 436 30 448 128 300 152 288 144 32 152Z',
    plate: 'M54 56 212 37 226 45 427 41 437 120 298 141 286 133 44 141Z',
    metal: ['#ffffff', '#ffffff', '#d8d8ea'], fill: ['#7a2bd6', '#35137c', '#140633'],
    back: `<path class="hb-glitch-a" fill="#00eaff" d="M34 38 206 18 218 26 428 22 440 120 292 144 280 136 22 144Z"/><path class="hb-glitch-b" fill="#ff1f8f" d="M54 56 224 36 236 44 446 40 460 138 310 162 298 154 42 162Z"/>`,
    inside: `<g fill="#ff2b9a">${range(7).flatMap((r) => range(15).map((c) => `<circle cx="${50 + c * 13 + (r % 2) * 6}" cy="${44 + r * 16}" r="${Math.max(0.6, 6.4 - c * 0.42).toFixed(1)}"/>`)).join('')}</g>
      <path d="M300 20 470 20 470 170 250 170Z" fill="#00d9f5" opacity=".55"/><path d="M340 20 470 20 470 170 300 170Z" fill="#ffe13d" opacity=".75"/>${web(440, 36, 170, 90, 180, 'stroke="#12051f" stroke-width="2"')}`,
    front: `<polygon points="${star(420, 40, 38, 0.62, 11)}" fill="#ffe13d" stroke="#12051f" stroke-width="4"/><g transform="translate(420 40)" fill="#12051f"><ellipse rx="5" ry="8" cy="3"/><circle cy="-8" r="5"/><path d="M-4-2-16-10-18-2M4-2 16-10 18-2M-4 6-15 12-13 20M4 6 15 12 13 20" fill="none" stroke="#12051f" stroke-width="2.6"/></g>
      <g fill="#fff"><path d="M30 162h34v4H30zM22 154h20v3H22z"/><path d="M424 152h30v4h-30z" fill="#00eaff"/></g>`,
  },
  // Silhueta de asa de morcego, holofote e cidade à noite.
  batman: {
    label: 'ATENDER', size: 54, y: 94, maxWidth: 250, tracking: 1,
    textFill: ['#fff3a6', '#f0b90b'], textStroke: '#050505',
    frame: 'M10 34Q70 54 128 36 160 28 202 40L214 6 228 30H252L266 6 278 40Q320 28 352 36 410 54 470 34 440 76 446 126 418 112 392 138 366 120 334 146 300 126 272 146 256 150 240 176 224 150 208 146 180 126 146 146 114 120 88 138 62 112 34 126 40 76 10 34Z',
    plate: 'M34 48Q82 62 130 46 166 38 210 50L219 28 224 40H256L261 28 270 50Q314 38 350 46 398 62 446 48 428 80 432 108 410 102 390 122 364 106 334 131 300 112 266 134 252 138 240 156 228 138 214 134 180 112 146 131 116 106 90 122 70 102 48 108 52 80 34 48Z',
    metal: ['#ffe680', '#d6a209', '#5c4300'], fill: ['#3a3f4a', '#16181d', '#050506'],
    inside: `<g class="hb-pulse"><path d="M240 170 110 10H370Z" fill="#ffe34d" opacity=".16"/><ellipse cx="240" cy="60" rx="108" ry="42" fill="#ffe34d" opacity=".22"/></g>
      <path fill="#000" opacity=".7" d="M30 170V112H52V98H66V112H84V90H92V82H98V90H108V118H126V104H146V120H164V108H176V96H184V108H196V170ZM284 170V108H298V94H306V108H320V120H336V100H356V116H372V88H380V80H386V88H396V110H412V98H428V112H450V170Z"/>
      <path fill="#ffd93b" opacity=".8" d="M88 98h3v4h-3zM98 106h3v4h-3zM134 112h3v4h-3zM344 108h3v4h-3zM378 96h3v4h-3zM388 104h3v4h-3zM418 106h3v4h-3zM58 104h3v4h-3z"/>`,
    front: `<path d="M34 48Q82 62 130 46 166 38 210 50" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>`,
  },
  // Escudo redondo sobre faixa listrada de metal gasto.
  'capitao-america': {
    label: 'AVANTE', size: 68, x: 306, maxWidth: 230, tracking: 3,
    textFill: ['#ffffff', '#cfd8e6'], textStroke: '#0a2142',
    frame: 'M96 38H436L456 58V126L436 146H96Z',
    plate: 'M96 49H431L445 63V121L431 135H96Z',
    metal: ['#ffffff', '#a9b4c4', '#4f5b6e'], fill: ['#2c62a8', '#184078', '#0a2142'],
    inside: `<g fill="#c42334"><path d="M96 49H450V60H96zM96 124H450V135H96z"/></g><g fill="#fff"><path d="M96 60H450V64H96zM96 120H450V124H96z"/></g><g stroke="#fff" stroke-opacity=".13" stroke-width="1.5"><path d="M210 74 250 70M330 112 392 106M400 80 436 77M190 110 214 108"/></g>`,
    front: `<g><circle cx="96" cy="92" r="80" fill="#5a0b15"/><circle cx="96" cy="92" r="77" fill="#c81f33"/><circle cx="96" cy="92" r="60" fill="#eef1f5"/><circle cx="96" cy="92" r="44" fill="#c81f33"/><circle cx="96" cy="92" r="29" fill="#1c4b8c"/><polygon points="${star(96, 92, 27)}" fill="#fff"/>
      <g class="hb-spin" style="transform-origin:96px 92px" fill="#fff" opacity=".22"><path d="M96 92 62 22A77 77 0 0 1 104 15ZM96 92 130 162A77 77 0 0 1 88 169Z"/></g><circle cx="96" cy="92" r="77" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/></g>`,
  },
  // Placa inclinada em alta velocidade, com rastros e raio.
  flash: {
    label: 'CORRER', size: 50, x: 230, maxWidth: 236, tracking: 1,
    textFill: ['#ffffff', '#ffe14a'], textStroke: '#5e0008',
    frame: 'M104 34H462L420 150H20L38 122H64L72 100H40L50 74H82L90 56H68Z',
    plate: 'M112 45H446L412 139H44L50 131H72L86 91H60L62 84H90L102 48Z',
    metal: ['#fff6a8', '#ffc21a', '#a65b00'], fill: ['#ff4a35', '#d0101f', '#6d000c'],
    back: `<g class="hb-dash" stroke="#ffd83d" stroke-width="5" stroke-linecap="round"><path d="M2 50H60M10 88H34M0 112H42M6 160H90"/></g>`,
    inside: `<g fill="#ff8a3c" opacity=".55"><path d="M40 60H250L200 66H40zM40 112H320L240 119H40zM40 92H150L120 97H40z"/></g><path d="M300 30H470L420 160H250Z" fill="#ffb01f" opacity=".22"/>`,
    front: `<g class="hb-flicker">${bolt(392, 10, 2.4, 'fill="#fff" opacity=".9" stroke="#fff" stroke-width="5" stroke-linejoin="round"')}${bolt(392, 10, 2.4, 'fill="#ffd21f" stroke="#8a3c00" stroke-width="1.6" stroke-linejoin="round"')}</g>`,
  },
  // Fita cassete com carretéis que giram, flutuando na galáxia.
  'guardioes-da-galaxia': {
    label: 'DECOLAR', size: 62, y: 54, maxWidth: 260, tracking: 1,
    textFill: ['#fff4d6', '#ffb35c'], textStroke: '#2a0d45', strokeWidth: 6,
    frame: 'M66 12H414Q430 12 430 28V152Q430 168 414 168H66Q50 168 50 152V28Q50 12 66 12Z',
    plate: 'M72 22H408Q419 22 419 33V147Q419 158 408 158H72Q61 158 61 147V33Q61 22 72 22Z',
    metal: ['#ffd9a0', '#f05a28', '#7a1f3c'], fill: ['#5a2a92', '#2d1259', '#10052b'],
    inside: `<path d="M61 84H419V96H61z" fill="#f05a28"/><path d="M61 96H419V104H61z" fill="#ffb35c"/><path d="M61 104H419V110H61z" fill="#41d3e8"/>
      <g fill="#fff">${range(26).map((i) => `<circle class="${i % 3 ? '' : 'hb-twinkle'}" cx="${70 + ((i * 83) % 344)}" cy="${28 + ((i * 47) % 126)}" r="${0.8 + (i % 3) * 0.6}"/>`).join('')}</g>
      <path d="M130 158 142 138H338L350 158Z" fill="#0b0320" stroke="#41d3e8" stroke-width="2"/>`,
    front: `<rect x="138" y="84" width="204" height="48" rx="24" fill="#0b0320" stroke="#ffd9a0" stroke-width="3"/><rect x="204" y="93" width="72" height="30" rx="4" fill="#3b2411"/><path d="M204 118Q240 98 276 118V123H204Z" fill="#6b431f"/>
      ${[166, 314].map((cx) => `<g class="hb-spin" style="transform-origin:${cx}px 108px"><circle cx="${cx}" cy="108" r="18" fill="#fff4d6"/><circle cx="${cx}" cy="108" r="9" fill="#0b0320"/><g fill="#0b0320">${range(6).map((i) => `<rect x="${cx - 2}" y="91" width="4" height="8" transform="rotate(${i * 60} ${cx} 108)"/>`).join('')}</g></g>`).join('')}
      <g fill="#7a1f3c">${[[66, 28], [414, 28], [66, 152], [414, 152]].map(([x, y]) => `<circle cx="${x + (x < 240 ? 8 : -8)}" cy="${y + (y < 90 ? 6 : -6)}" r="4"/>`).join('')}</g>`,
  },
  // Blindagem angular com reator pulsando e linhas de interface.
  'homem-de-ferro': {
    label: 'ATIVAR', size: 72, x: 306, maxWidth: 230, tracking: 3,
    textFill: ['#fffbe0', '#ffcf4d'], textStroke: '#3d0408',
    frame: 'M60 30H190L204 40H300L314 30H438L462 62V106L430 150H318L304 140H200L186 150H60Z',
    plate: 'M70 41H186L200 51H304L318 41H432L450 65V103L425 139H322L308 129H196L182 139H70Z',
    metal: ['#fff0b0', '#dba02c', '#6b4206'], fill: ['#d92e36', '#951019', '#3d0408'],
    inside: `<path d="M150 30 184 92 150 154H60V30Z" fill="#000" opacity=".25"/><g fill="none" stroke="#ffd76a" stroke-opacity=".5" stroke-width="2"><path d="M178 64H222L232 56H300M178 120H214L224 126H292M360 126H404L426 104M390 54H420L434 72"/></g><g fill="#ffd76a"><circle cx="300" cy="56" r="3"/><circle cx="292" cy="126" r="3"/><circle cx="360" cy="126" r="3"/></g><path d="M334 41H360L330 139H304Z" fill="#fff" opacity=".07"/>`,
    front: `<circle cx="98" cy="90" r="72" fill="url(#METAL)" stroke="#3d2503" stroke-width="2"/><circle cx="98" cy="90" r="60" fill="#1c262e"/><g fill="#8fb4c4" stroke="#0d1418" stroke-width="1.5">${range(10).map((i) => `<path d="M88 36H108L104 50H92Z" transform="rotate(${i * 36} 98 90)"/>`).join('')}</g>
      <g class="hb-pulse"><circle cx="98" cy="90" r="36" fill="#38d6ff"/><circle cx="98" cy="90" r="27" fill="#c9f7ff"/><circle cx="98" cy="90" r="17" fill="#fff"/></g><g class="hb-spin" style="transform-origin:98px 90px" fill="none" stroke="#0e5f7c" stroke-width="3"><circle cx="98" cy="90" r="32" stroke-dasharray="14 8"/></g>`,
  },
  // Vermelho e azul com teias nos cantos e aranha pendurada.
  'homem-aranha': {
    label: 'ESCALAR', size: 84, x: 222, maxWidth: 280, tracking: 1,
    textFill: ['#ffffff', '#e4ecf8'], textStroke: '#1a0207',
    frame: 'M64 30H416Q450 30 450 64V116Q450 150 416 150H64Q30 150 30 116V64Q30 30 64 30Z',
    plate: 'M66 40H414Q440 40 440 66V114Q440 140 414 140H66Q40 140 40 114V66Q40 40 66 40Z',
    metal: ['#3c4a63', '#141b2a', '#05070d'], fill: ['#ff3a45', '#d3101f', '#7d0510'],
    inside: `<path d="M40 140V108Q130 142 240 122 350 104 440 126V140Z" fill="#1c55b5"/><path d="M40 108Q130 142 240 122 350 104 440 126" fill="none" stroke="#0a1f4d" stroke-width="4"/>${web(36, 36, 210, 0, 90, 'stroke="#3a0208" stroke-opacity=".75" stroke-width="2.2"')}${web(444, 36, 170, 90, 180, 'stroke="#3a0208" stroke-opacity=".75" stroke-width="2.2"')}`,
    back: `<g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"><path d="M38 46 4 8M34 58 0 40M50 34 30 2M442 134 476 170M446 122 480 136M430 146 450 178"/><path d="M14 18Q20 26 8 44M20 4 14 18"/></g>`,
    front: `<g class="hb-hang"><path d="M412 0V56" stroke="#fff" stroke-width="2"/><g transform="translate(412 72)"><path d="M-5-4-18-14-24-4M5-4 18-14 24-4M-5 0-20-2-26 10M5 0 20-2 26 10M-4 4-16 12-18 26M4 4 16 12 18 26" fill="none" stroke="#0a0a10" stroke-width="3.4" stroke-linejoin="round"/><ellipse cy="9" rx="8.5" ry="13" fill="#0a0a10"/><circle cy="-7" r="7" fill="#0a0a10"/><path d="M-5-9-1-5-5-4ZM5-9 1-5 5-4Z" fill="#fff"/></g></g>`,
  },
  // Bloco de rocha rachado, energia gama nas fendas e pano roxo rasgado.
  hulk: {
    label: 'ESMAGAR', size: 62, maxWidth: 330, tracking: 2, y: 88,
    textFill: ['#f2ffd0', '#8be03c'], textStroke: '#10240a', strokeWidth: 9,
    frame: 'M40 52 72 26 120 34 158 16 214 30 268 14 318 32 372 18 408 40 452 48 442 88 460 118 420 146 366 138 320 158 262 144 204 160 150 142 96 154 58 134 24 122 38 88Z',
    plate: 'M54 60 80 40 122 47 160 30 214 43 268 28 318 45 368 32 400 51 436 58 428 88 442 112 414 132 364 125 318 143 262 131 206 146 152 129 98 140 68 124 42 114 52 88Z',
    metal: ['#93a08a', '#56624e', '#20281b'], fill: ['#5da432', '#357019', '#143808'],
    back: `<path fill="#5b2f8a" stroke="#2a1145" stroke-width="3" d="M70 130 410 130 420 152 398 160 392 178 366 164 340 174 318 162 290 178 262 164 232 176 206 164 178 178 150 164 122 176 104 160 76 166Z"/><path d="M130 140 138 168M224 142 220 170M330 142 336 168" stroke="#2a1145" stroke-width="3" fill="none"/>`,
    inside: `<g class="hb-pulse" fill="none" stroke="#d4ff5e" stroke-width="4" stroke-linejoin="bevel"><path d="M122 40 134 62 118 78M160 30 152 48M60 104 88 98 104 116 98 142M368 30 356 54 382 70 376 84M436 100 404 96 386 116 390 130M262 144 254 126 274 118"/></g><g fill="#0d2605" opacity=".45"><path d="M54 60 80 40 122 47 96 62ZM318 143 364 125 414 132 372 118ZM160 30 214 43 190 54Z"/></g><path d="M214 43 268 28 318 45 270 52Z" fill="#c4f58a" opacity=".3"/>`,
    front: `<g fill="#6f7d64" stroke="#20281b" stroke-width="2"><path class="hb-shake" d="M14 40 30 30 36 46 22 54ZM450 20 466 28 458 42 444 36Z"/><path d="M6 138 18 132 24 146 12 150ZM458 146 470 142 474 156 462 158Z"/></g>`,
  },
  // Adesivo de desenho animado: estouro colorido e um emblema por integrante.
  'jovens-titans': {
    label: 'VAMOS', size: 72, maxWidth: 270, tracking: 3, y: 84,
    textFill: ['#fff36b', '#ff9d1f'], textStroke: '#240b3d', strokeWidth: 12,
    frame: 'M80 34Q240 10 400 34 452 42 448 92 446 138 398 144 240 162 82 144 34 138 32 92 28 42 80 34Z',
    plate: 'M84 44Q240 22 396 44 440 50 437 92 436 130 394 134 240 151 86 134 44 130 43 92 40 50 84 44Z',
    metal: ['#240b3d', '#240b3d', '#240b3d'], fill: ['#c44bff', '#8a22cf', '#4d0f86'],
    back: `<polygon points="${star(240, 90, 236, 0.72, 16)}" transform="translate(0 52) scale(1 .42)" fill="#32d5d2" stroke="#240b3d" stroke-width="5"/>`,
    inside: `${rays(240, 90, 260, 14, 'fill="#ff4fb0" opacity=".5"')}<ellipse cx="240" cy="36" rx="190" ry="24" fill="#fff" opacity=".28"/>`,
    front: `<g stroke="#240b3d" stroke-width="4">${[['#e5252a', 112], ['#ff9a1f', 176], ['#3b6bff', 240], ['#40c93c', 304], ['#5a3aa8', 368]].map(([c, x], i) => `<g class="hb-bounce" style="animation-delay:${i * 0.14}s"><circle cx="${x}" cy="142" r="19" fill="${c}"/></g>`).join('')}</g>
      <g fill="#fff" stroke="#240b3d" stroke-width="1.5" stroke-linejoin="round"><path d="M104 152V132H114Q122 133 120 140L115 143 121 152H115L110 144V152ZM109 136V140H113Q116 138 113 136Z"/><polygon points="${star(176, 142, 12)}"/><path d="M240 131 244 134 249 133 250 138 254 142 250 146 249 151 244 150 240 153 236 150 231 151 230 146 226 142 230 138 231 133 236 134Z"/><path d="M294 146 298 136 302 142H306L310 136 314 146 304 154Z"/><path d="M356 136Q362 142 368 137 374 142 380 136 378 148 368 153 358 148 356 136Z"/></g><circle cx="240" cy="142" r="4" fill="#3b6bff"/>`,
  },
  // O próprio botão é uma joaninha, com antenas, bolinhas e brilho.
  ladybug: {
    label: 'Transformar', size: 48, x: 266, maxWidth: 270,
    textFill: ['#ffffff', '#ffe3e8'], textStroke: '#3d0009', strokeWidth: 9,
    frame: 'M120 26H384Q452 30 456 92 452 152 384 156H120Q60 152 58 92 60 30 120 26Z',
    plate: 'M122 36H382Q442 40 445 92 442 142 382 146H122Q70 142 69 92 70 40 122 36Z',
    metal: ['#4a4a55', '#17171c', '#000000'], fill: ['#ff5166', '#e30f2f', '#8f0018'],
    back: `<g fill="none" stroke="#17171c" stroke-width="6" stroke-linecap="round"><path class="hb-sway" d="M62 46Q50 20 22 16M46 60Q26 46 6 52"/></g><circle cx="21" cy="16" r="8" fill="#e30f2f" stroke="#17171c" stroke-width="4"/><circle cx="7" cy="52" r="7" fill="#e30f2f" stroke="#17171c" stroke-width="4"/>`,
    inside: `<path d="M126 92H446" stroke="#3d0009" stroke-opacity=".4" stroke-width="3"/><g fill="#17070a"><circle cx="160" cy="46" r="17"/><circle cx="232" cy="38" r="13"/><circle cx="312" cy="42" r="17"/><circle cx="392" cy="54" r="19"/><circle cx="172" cy="140" r="17"/><circle cx="254" cy="146" r="16"/><circle cx="334" cy="142" r="15"/><circle cx="408" cy="128" r="16"/></g><ellipse cx="270" cy="50" rx="150" ry="9" fill="#fff" opacity=".28"/>`,
    front: `<path d="M118 30Q30 34 28 92 30 150 118 154 142 126 142 92 142 58 118 30Z" fill="#17171c" stroke="#000" stroke-width="2"/><path d="M112 42Q56 44 46 78 76 54 124 58Z" fill="#fff" opacity=".14"/><g class="hb-blink" style="transform-origin:80px 88px"><ellipse cx="62" cy="88" rx="14" ry="18" fill="#fff"/><ellipse cx="100" cy="88" rx="14" ry="18" fill="#fff"/><circle cx="66" cy="90" r="8.5" fill="#1b8fd6"/><circle cx="98" cy="90" r="8.5" fill="#1b8fd6"/><circle cx="67" cy="90" r="4.5"/><circle cx="97" cy="90" r="4.5"/><circle cx="69" cy="86" r="2.6" fill="#fff"/><circle cx="99" cy="86" r="2.6" fill="#fff"/></g><path d="M70 118Q82 130 94 118" fill="none" stroke="#ff5166" stroke-width="4" stroke-linecap="round"/>
      <g class="hb-twinkle" fill="#fff"><polygon points="${star(438, 34, 15, 0.22, 4)}"/><polygon points="${star(462, 58, 8, 0.22, 4)}"/></g>`,
  },
  // Emblema de aliança: placa facetada, sol dourado e uma joia por herói.
  'liga-da-justica': {
    label: 'CONVOCAR', size: 50, maxWidth: 310, tracking: 2, y: 90,
    textFill: ['#ffffff', '#c3d4ea'], textStroke: '#06142b',
    frame: 'M24 92 62 40H176L240 10 304 40H418L456 92 418 144H304L240 172 176 144H62Z',
    plate: 'M39 92 68 51H179L240 23 301 51H412L441 92 412 133H301L240 159 179 133H68Z',
    metal: ['#fff0b5', '#caa03a', '#5c420c'], fill: ['#3b7cc6', '#1a437e', '#081c3c'],
    inside: `${rays(240, 92, 260, 18, 'fill="#8fc1ff" opacity=".16"')}<path d="M39 92 68 51H412L441 92Z" fill="#fff" opacity=".07"/>`,
    front: `<polygon class="hb-pulse" points="${star(240, 36, 21)}" fill="#ffe27a" stroke="#5c420c" stroke-width="2.5"/>${[['#d21f2d', 102], ['#1f66e0', 148], ['#e2b52c', 194], ['#35b34a', 286], ['#ff7a1a', 332], ['#9aa4b4', 378]].map(([c, x], i) => gem(Number(x), 138, 11, String(c), i * 0.25)).join('')}<path d="M52 92 74 62M428 92 406 62" stroke="#fff" stroke-opacity=".5" stroke-width="2.5"/>`,
  },
  // Muro de tijolos com grafite, respingos e tinta escorrendo.
  'miles-morales': {
    label: 'SE JOGA', size: 74, maxWidth: 330, tracking: 1, y: 88,
    textFill: ['#ffffff', '#ffffff'], textStroke: '#e01030', strokeWidth: 9,
    frame: 'M34 34H446V146H34Z', plate: 'M39 39H441V141H39Z',
    metal: ['#3a3a42', '#1a1a1f', '#060608'], fill: ['#2b2b33', '#19191f', '#0b0b0f'],
    back: `<path fill="#e01030" d="M20 60Q10 30 48 28 90 12 150 24 230 8 300 22 380 8 440 26 474 32 462 70 476 110 456 140 440 158 400 152V170Q396 180 392 170V152H330V164Q326 172 322 164V152H160V172Q155 180 150 172V154H92V162Q88 170 84 162V154H46Q12 150 20 118Z"/>`,
    inside: `<g fill="none" stroke="#000" stroke-width="3">${range(5).map((r) => `<path d="M39 ${39 + r * 21}H441${range(9).map((c) => `M${50 + c * 52 + (r % 2) * 26} ${39 + r * 21}v21`).join('')}"/>`).join('')}</g><g stroke="#fff" stroke-opacity=".06" stroke-width="2">${range(5).map((r) => `<path d="M39 ${42 + r * 21}H441"/>`).join('')}</g>${web(441, 39, 190, 90, 180, 'stroke="#e01030" stroke-width="2.4"')}
      <g fill="#21cbe5" opacity=".85"><circle cx="78" cy="118" r="20"/><circle cx="104" cy="128" r="6"/><circle cx="58" cy="94" r="5"/><circle cx="108" cy="110" r="3.4"/><circle cx="92" cy="92" r="4"/><path d="M70 128h5v18h-5zM84 130h4v16h-4z"/></g>`,
    front: `<path class="hb-draw" d="M112 126Q230 112 372 124L350 130Q300 126 270 130" fill="none" stroke="#21cbe5" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><g fill="#e01030"><circle cx="26" cy="20" r="5"/><circle cx="12" cy="32" r="3"/><circle cx="462" cy="14" r="4"/><circle cx="474" cy="160" r="5"/><circle cx="14" cy="166" r="4"/></g>`,
  },
  // Tiara dourada com estrela, braceletes e laço luminoso.
  'mulher-maravilha': {
    label: 'DESPERTAR', size: 54, maxWidth: 236, y: 100, tracking: 2,
    textFill: ['#fffbe2', '#ffd466'], textStroke: '#4a0713',
    frame: 'M28 62Q130 58 188 36 220 24 240 2 260 24 292 36 350 58 452 62L444 142Q340 150 240 166 140 150 36 142Z',
    plate: 'M41 73Q140 68 194 46 224 34 240 18 256 34 286 46 340 68 439 73L433 132Q340 139 240 154 140 139 47 132Z',
    metal: ['#fff3b8', '#e0a92e', '#7a4c08'], fill: ['#d52c42', '#9c1428', '#4a0713'],
    inside: `<path d="M41 73H120L90 140H41ZM439 73H360L390 140H439Z" fill="#1c4585"/><path d="M120 66 90 142M360 66 390 142" stroke="#ffd466" stroke-width="4"/><g fill="#fff"><polygon points="${star(72, 104, 14)}"/><polygon points="${star(408, 104, 14)}"/></g>`,
    front: `<polygon points="${star(240, 48, 25)}" fill="#e3203a" stroke="#fff3b8" stroke-width="3.5"/><path d="M52 66Q134 62 192 41M428 66Q346 62 288 41" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>
      <path d="M16 150Q80 178 160 160T320 162 466 146Q478 130 456 124 436 126 446 142" fill="none" stroke="#a86a08" stroke-width="8" stroke-linecap="round"/><path class="hb-rope" d="M16 150Q80 178 160 160T320 162 466 146Q478 130 456 124 436 126 446 142" fill="none" stroke="#ffe27a" stroke-width="5" stroke-dasharray="9 4"/>`,
  },
  // Pôster retrô dos anos 60: oval, raios, cidade e máscara.
  'os-incriveis': {
    label: 'AO RESGATE', size: 78, maxWidth: 310, y: 100,
    textFill: ['#ffffff', '#ffe9a8'], textStroke: '#1a0503',
    frame: 'M240 18C360 18 462 48 462 92S360 166 240 166 18 136 18 92 120 18 240 18Z',
    plate: 'M240 29C354 29 448 56 448 92S354 155 240 155 32 128 32 92 126 29 240 29Z',
    metal: ['#2b2b2b', '#0c0c0c', '#000000'], fill: ['#ffc233', '#f5731a', '#d3200f'],
    back: `<ellipse cx="240" cy="92" rx="232" ry="82" fill="#ffd349"/>`,
    inside: `${rays(240, 120, 280, 20, 'fill="#ffe27a" opacity=".5"')}<path fill="#8c0f08" d="M20 170V118H48V104H70V120H88V96H100V84H112V96H122V122H142V108H160V124H320V104H340V120H356V92H366V78H376V92H388V116H408V102H430V120H460V170Z"/><path d="M20 134H460V170H20Z" fill="#5e0703"/>`,
    front: `<g class="hb-bounce"><path d="M240 24Q214 2 178 10 172 44 206 50 228 50 240 38 252 50 274 50 308 44 302 10 266 2 240 24Z" fill="#0c0c0c" stroke="#ffd349" stroke-width="3"/><path d="M192 26Q210 18 226 34 210 42 194 36ZM288 26Q270 18 254 34 270 42 286 36Z" fill="#fff"/></g>`,
  },
  // Vibranium: colmeia, energia roxa em garras e colar de presas.
  'pantera-negra': {
    label: 'RUGIR', size: 70, maxWidth: 260, tracking: 8, y: 84,
    textFill: ['#ffffff', '#c9b8e6'], textStroke: '#12061f',
    frame: 'M20 70 60 28H200L240 40 280 28H420L460 70 430 134H50Z',
    plate: 'M34 72 66 39H198L240 52 282 39H414L446 72 422 123H58Z',
    metal: ['#f1eef7', '#8d86a0', '#2b2636'], fill: ['#33244a', '#1a1028', '#07030d'],
    inside: `<g fill="none" stroke="#9a5cf0" stroke-opacity=".38" stroke-width="1.6">${range(6).map((r) => `<path d="${range(20).map((c) => `M${24 + c * 24 + (r % 2) * 12} ${36 + r * 18}l12-6 12 6v12l-12 6-12-6z`).join('')}"/>`).join('')}</g>`,
    front: `<g class="hb-claw" fill="#a862ff" stroke="#e9d6ff" stroke-width="1.5"><path d="M64 34Q84 78 62 128 98 82 76 34ZM86 34Q108 78 88 128 122 82 98 34ZM108 34Q130 78 114 128 146 82 120 34Z"/><path d="M416 34Q396 78 418 128 382 82 404 34ZM394 34Q372 78 392 128 358 82 382 34ZM372 34Q350 78 366 128 334 82 360 34Z"/></g>
      <g fill="url(#METAL)" stroke="#1a1028" stroke-width="2">${range(13).map((i) => { const x = 72 + i * 28; const h = 22 + (6 - Math.abs(i - 6)) * 3; return `<path d="M${x - 9} 130H${x + 9}Q${x + 7} ${130 + h * 0.6} ${x} ${130 + h}Q${x - 7} ${130 + h * 0.6} ${x - 9} 130Z"/>`; }).join('')}<path d="M52 122H428V133H52Z"/></g><g fill="#a862ff">${range(13).map((i) => `<circle cx="${72 + i * 28}" cy="127.500" r="2.600"/>`).join('')}</g>`,
  },
  // Trio noturno: orelhas de gato, crista de lagarto e penas de coruja sob a lua.
  'pj-masks': {
    label: 'SER HERÓI', size: 64, maxWidth: 320, y: 100,
    textFill: ['#ffffff', '#d9f3ff'], textStroke: '#071a3b', strokeWidth: 9,
    frame: 'M70 46H410Q452 46 452 98 452 150 410 150H70Q28 150 28 98 28 46 70 46Z',
    plate: 'M72 56H408Q441 56 441 98 441 140 408 140H72Q39 140 39 98 39 56 72 56Z',
    metal: ['#ffffff', '#b9c8e6', '#5a6fa0'], fill: ['#1b3f86', '#122a62', '#081638'],
    back: `<g stroke="#071a3b" stroke-width="4" stroke-linejoin="round"><path d="M56 60 62 8 100 36H124L160 8 166 60Z" fill="#1487db"/><path d="M182 60 188 34 202 40 208 16 224 28 240 4 256 28 272 16 278 40 292 34 298 60Z" fill="#46c45c"/><path d="M314 60 306 6 344 28 366 18 388 28 426 6 418 60Z" fill="#e23440"/></g><path d="M72 26 76 44 88 38ZM150 26 146 44 134 38Z" fill="#7cc8ff"/><path d="M322 22 338 32 326 42ZM410 22 394 32 406 42Z" fill="#ff9aa0"/>`,
    inside: `<path d="M39 50H170L150 146H39Z" fill="#1487db" opacity=".75"/><path d="M170 50H312L292 146H150Z" fill="#37a94c" opacity=".75"/><path d="M312 50H445V146H292Z" fill="#d32634" opacity=".75"/><path d="M170 50 150 146M312 50 292 146" stroke="#fff" stroke-width="4"/><path fill="#071a3b" opacity=".45" d="M39 146V126H70V116H92V128H126V120H150V130H200V118H222V128H262V120H290V130H330V116H352V126H392V118H416V128H445V146Z"/><g fill="#fff">${range(16).map((i) => `<circle cx="${50 + ((i * 97) % 384)}" cy="${62 + ((i * 29) % 26)}" r="${1 + (i % 2)}"/>`).join('')}</g>`,
    front: `<g class="hb-pulse"><path d="M446 116A26 26 0 1 0 470 154 30 30 0 0 1 446 116Z" fill="#ffe98a" stroke="#071a3b" stroke-width="3"/></g>`,
  },
  // Placa lapidada em azul com capa vermelha ondulando atrás.
  superman: {
    label: 'VOAR', size: 88, maxWidth: 230, tracking: 6, y: 88,
    textFill: ['#fff8c2', '#ffcf1f'], textStroke: '#7a0a14', strokeWidth: 10,
    frame: 'M104 22H376L424 70 372 138 240 168 108 138 56 70Z',
    plate: 'M109 33H371L410 71 365 128 240 156 115 128 70 71Z',
    metal: ['#fff2a0', '#f0b51a', '#8a5400'], fill: ['#3f93ea', '#1758b0', '#0a2c66'],
    back: `<g class="hb-cape"><path d="M110 24Q50 20 6 44 26 62 10 88 34 100 16 132 50 134 44 166 100 142 150 150L330 150Q380 142 436 166 430 134 464 132 446 100 470 88 454 62 474 44 430 20 370 24Z" fill="#c4152a" stroke="#6d0713" stroke-width="3"/><path d="M96 34Q60 60 50 160M80 30Q36 60 18 128M384 34Q420 60 430 160M400 30Q444 60 462 128" fill="none" stroke="#6d0713" stroke-width="4" opacity=".7"/><path d="M70 30Q40 40 14 84M410 30Q440 40 466 84" fill="none" stroke="#ff6a78" stroke-width="3" opacity=".7"/></g>`,
    inside: `${rays(240, 176, 260, 26, 'fill="#fff" opacity=".12"')}<path d="M109 33 140 71 115 128 70 71ZM371 33 340 71 365 128 410 71Z" fill="#fff" opacity=".12"/><path d="M109 33H371L340 50H140Z" fill="#fff" opacity=".22"/>`,
    front: `<path d="M118 40H362" stroke="#fff" stroke-opacity=".7" stroke-width="2"/><g class="hb-twinkle" fill="#fff"><polygon points="${star(396, 48, 14, 0.2, 4)}"/></g>`,
  },
  // Martelo de pedra gravado com runas e carregado de relâmpagos.
  thor: {
    label: 'ERGUER', size: 40, x: 196, y: 84, maxWidth: 240, tracking: 1,
    textFill: ['#ffffff', '#a9e2ff'], textStroke: '#0b1f38',
    frame: 'M52 20H340L366 46V134L340 160H52L26 134V46Z',
    plate: 'M58 34H334L352 52V128L334 146H58L40 128V52Z',
    metal: ['#e6edf3', '#8493a3', '#333f4c'], fill: ['#5f7183', '#3b4a5a', '#1c2632'],
    back: `<path d="M350 74H446V106H350Z" fill="#5c3a1e" stroke="#26150a" stroke-width="3"/><g stroke="#26150a" stroke-width="3">${range(6).map((i) => `<path d="M${368 + i * 13} 74l9 32"/>`).join('')}</g><path d="M440 68H458L466 78V102L458 112H440Z" fill="#c59a3c" stroke="#4a3208" stroke-width="3"/><path d="M462 90Q482 62 470 34" fill="none" stroke="#5c3a1e" stroke-width="6"/>`,
    inside: `<path d="M40 52 58 34H334L352 52 330 58H62Z" fill="#fff" opacity=".18"/><g fill="none" stroke="#8fdcff" stroke-width="3" class="hb-pulse"><path d="M80 118v18M80 118l9 7-9 5M106 136v-18l10 6v12M134 118v18M134 124l10-5M134 131l10-5M164 118l-6 9 6 9M172 118l6 9-6 9M196 118v18M196 118l9 8M196 136l9-8M226 118v18M236 118v18M226 124l10 6M258 118v18l10-6M290 118v18M284 122l12 10M296 122l-12 10"/></g><path d="M62 110H330" stroke="#c59a3c" stroke-width="3"/>`,
    front: `<g fill="#c59a3c" stroke="#4a3208" stroke-width="2"><path d="M26 46 52 20 64 20 38 58H26ZM366 46 340 20H328L354 58H366ZM26 134 52 160H64L38 122H26ZM366 134 340 160H328L354 122H366Z"/></g>
      <g class="hb-flicker" fill="none" stroke-linejoin="bevel"><path d="M334 4 312 34 330 36 300 66M20 176 44 148 34 144 62 118M388 134 372 152 386 156 366 178" stroke="#48bdff" stroke-width="9" opacity=".55"/><path d="M334 4 312 34 330 36 300 66M20 176 44 148 34 144 62 118M388 134 372 152 386 156 366 178" stroke="#f2fcff" stroke-width="3.5"/></g>`,
  },
  // Manopla dourada com as seis joias acesas em sequência.
  vingadores: {
    label: 'REUNIR', size: 56, maxWidth: 290, tracking: 4, y: 113,
    textFill: ['#ffffff', '#c7d6ec'], textStroke: '#0a1730',
    frame: 'M42 60Q44 34 72 34 88 14 112 30 134 10 158 28 182 6 208 26 240 2 272 26 298 6 322 28 346 10 368 30 392 14 408 34 436 34 438 60L454 100 430 150 240 164 50 150 26 100Z',
    plate: 'M58 74H422L438 102 421 139 240 152 59 139 42 102Z',
    metal: ['#ffe9a3', '#d1962a', '#6b3f07'], fill: ['#3c78c4', '#1d427c', '#0a1c3d'],
    inside: `${rays(240, 104, 240, 16, 'fill="#9cc6ff" opacity=".13"')}<path d="M58 74H422L430 88H50Z" fill="#fff" opacity=".16"/>`,
    front: `<g stroke="#6b3f07" stroke-width="2.5" fill="none" opacity=".7"><path d="M112 30 116 66M158 28 160 66M208 26V66M272 26V66M322 28 320 66M368 30 364 66"/></g>${[['#f5c518', 88], ['#8b35e0', 136], ['#2f7bff', 184], ['#ff8a1f', 296], ['#2fc25b', 344], ['#e8253a', 392]].map(([c, x], i) => gem(Number(x), 50, 13, String(c), i * 0.3)).join('')}<polygon class="hb-pulse" points="${star(240, 44, 23, 0.45, 4)}" fill="#fff" stroke="#6b3f07" stroke-width="2.5"/>`,
  },
};
