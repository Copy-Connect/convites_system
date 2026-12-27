// Kit de desenho dos temas próprios: formas, rostos, pessoas, bichos e cenários em SVG.
let defs = [];
let count = 0;
export const reset = () => { defs = []; count = 0; seed = 7; };
export const takeDefs = () => defs.join('');
let seed = 7;
export const rnd = (min = 0, max = 1) => { seed = (seed * 16807) % 2147483647; return min + (seed / 2147483647) * (max - min); };
export const range = (n) => Array.from({ length: n }, (_, i) => i);
export const many = (n, make) => range(n).map(make).join('');

const stops = (colors) => colors.map((c, i) => {
  const [color, opacity = 1, at = i / (colors.length - 1)] = [].concat(c);
  return `<stop offset="${at}" stop-color="${color}" stop-opacity="${opacity}"/>`;
}).join('');
/** Degradê linear (de cima para baixo) e radial. */
export const lg = (colors, x2 = 0, y2 = 1) => { const id = `g${count++}`; defs.push(`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops(colors)}</linearGradient>`); return `url(#${id})`; };
export const rg = (colors) => { const id = `g${count++}`; defs.push(`<radialGradient id="${id}">${stops(colors)}</radialGradient>`); return `url(#${id})`; };
export const clip = (shape, content) => { const id = `c${count++}`; defs.push(`<clipPath id="${id}">${shape}</clipPath>`); return `<g clip-path="url(#${id})">${content}</g>`; };

export const K = '#2b1b33';
const ink = (fill, sw = 7) => `fill="${fill}"${sw ? ` stroke="${K}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"` : ''}`;
export const R = (x, y, w, h, r, fill, sw) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${ink(fill, sw)}/>`;
export const C = (x, y, r, fill, sw) => `<circle cx="${x}" cy="${y}" r="${r}" ${ink(fill, sw)}/>`;
export const O = (x, y, rx, ry, fill, sw, rot = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" ${ink(fill, sw)}/>`;
export const P = (d, fill, sw) => `<path d="${d}" ${ink(fill, sw)}/>`;
export const L = (d, color = K, w = 7, extra = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
/** Linha grossa com contorno: braços, pernas, cabos. */
export const B = (d, color, w = 34, line = 7) => L(d, K, w + line * 2) + L(d, color, w);
export const G = (x, y, s, content, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${Array.isArray(s) ? s.join(' ') : s})">${content}</g>`;
export const A = (opacity, content) => `<g opacity="${opacity}">${content}</g>`;
export const T = (x, y, text, size, color = K, extra = '') => `<text x="${x}" y="${y}" font-family="Fredoka" font-weight="700" font-size="${size}" fill="${color}" text-anchor="middle" dominant-baseline="central" ${extra}>${text}</text>`;
export const glow = (x, y, r, color, opacity = 0.8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${rg([[color, opacity], [color, opacity * 0.35], [color, 0]])}"/>`;
export const shadow = (x, y, rx, ry = 22) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#000" opacity=".22"/>`;

export const starPath = (x, y, r, inner = 0.45, points = 5) => `M${range(points * 2).map((i) => { const a = (Math.PI * i) / points - Math.PI / 2; const d = i % 2 ? r * inner : r; return `${(x + Math.cos(a) * d).toFixed(1)} ${(y + Math.sin(a) * d).toFixed(1)}`; }).join('L')}Z`;
export const heartPath = (x, y, s) => `M${x} ${y + s * 0.9}C${x - s * 1.6} ${y - s * 0.1} ${x - s * 0.8} ${y - s * 1.1} ${x} ${y - s * 0.35}C${x + s * 0.8} ${y - s * 1.1} ${x + s * 1.6} ${y - s * 0.1} ${x} ${y + s * 0.9}Z`;
/** Contorno de nuvem em volta de um círculo: juba, lã, espuma, copa de árvore. */
export const scallop = (x, y, rx, ry, bumps, turn = 0) => { const p = range(bumps).map((i) => { const a = (Math.PI * 2 * i) / bumps + turn; return [x + Math.cos(a) * rx, y + Math.sin(a) * ry]; }); const r = (Math.PI * (rx + ry)) / 2 / bumps * 1.12; return `M${p[0].map((v) => v.toFixed(1)).join(' ')}${[...p.slice(1), p[0]].map((q) => `A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${q.map((v) => v.toFixed(1)).join(' ')}`).join('')}Z`; };
export const cloud = (x, y, s, color = '#fff', opacity = 0.95) => A(opacity, G(x, y, s, `<path d="M-120 40A46 46 0 0 1 -92 -34A72 72 0 0 1 42 -56A54 54 0 0 1 112 -14A32 32 0 0 1 120 40Z" fill="${color}"/>`));
export const rays = (x, y, r, n, color, opacity = 0.25, turn = 0) => A(opacity, many(n, (i) => { const a = (Math.PI * 2 * i) / n + turn; const b = a + Math.PI / n; return `<path d="M${x} ${y}L${x + Math.cos(a) * r} ${y + Math.sin(a) * r}L${x + Math.cos(b) * r} ${y + Math.sin(b) * r}Z" fill="${color}"/>`; }));
export const confetti = (w, y1, y2, n, colors = ['#ff902a', '#ffd54a', '#ff5f8f', '#41dcc8', '#ffffff', '#8b6bff']) => many(n, (i) => `<rect x="${rnd(0, w)}" y="${rnd(y1, y2)}" width="${rnd(10, 18)}" height="${rnd(16, 28)}" rx="4" fill="${colors[i % colors.length]}" transform="rotate(${rnd(0, 180)} ${rnd(0, w)} ${rnd(y1, y2)})"/>`);
export const skyStars = (w, h, n, color = '#fff') => many(n, () => `<circle cx="${rnd(0, w)}" cy="${rnd(0, h)}" r="${rnd(1.5, 4.5)}" fill="${color}" opacity="${rnd(0.35, 1)}"/>`);
export const lights = (w, y, n = 9, colors = ['#ffd54a']) => L(`M-20 ${y}Q${w / 4} ${y + 110} ${w / 2} ${y + 40}T${w + 20} ${y}`, '#1d1420', 5) + many(n, (i) => { const t = (i + 0.5) / n; const x = t * w; const yy = y + (t < 0.5 ? Math.sin(t * 2 * Math.PI) * 58 + t * 80 : -Math.sin((t - 0.5) * 2 * Math.PI) * 18 + (1 - t) * 80) + 14; const c = colors[i % colors.length]; return glow(x, yy + 18, 60, c, 0.6) + O(x, yy + 18, 13, 18, c, 4); });
export const flags = (w, y, colors, n = 10) => L(`M-20 ${y}Q${w / 2} ${y + 130} ${w + 20} ${y}`, '#fff', 5) + many(n, (i) => { const t = (i + 0.5) / n; const x = t * w; const yy = y + 4 * 65 * t * (1 - t); const s = (w / n) * 0.36; return `<path d="M${x - s} ${yy - 3}H${x + s}L${x} ${yy + s * 1.8}Z" fill="${colors[i % colors.length]}"/>`; });
export const hill = (w, h, y, rise, color, shift = 0) => `<path d="M0 ${y}C${w * (0.2 + shift)} ${y - rise} ${w * (0.38 + shift)} ${y - rise} ${w * 0.55} ${y - rise * 0.2}S${w * (0.85 - shift)} ${y - rise * 0.9} ${w} ${y - rise * 0.3}V${h}H0Z" fill="${color}"/>`;
export const peaks = (w, h, y, rise, color, n = 5, snow = '') => { const step = w / (n - 1); return many(n, (i) => { const x = i * step; const r = rise * (0.65 + 0.35 * Math.abs(Math.sin(i * 2.3 + 1))); return `<path d="M${x - step * 0.95} ${y}L${x} ${y - r}L${x + step * 0.95} ${y}Z" fill="${color}"/>${snow ? `<path d="M${x - step * 0.24} ${y - r * 0.75}L${x} ${y - r}L${x + step * 0.24} ${y - r * 0.75}L${x + step * 0.1} ${y - r * 0.8}L${x} ${y - r * 0.7}L${x - step * 0.1} ${y - r * 0.8}Z" fill="${snow}"/>` : ''}`; }) + `<rect x="0" y="${y - 2}" width="${w}" height="${h - y + 2}" fill="${color}"/>`; };
export const fill = (w, h, paint) => `<rect width="${w}" height="${h}" fill="${paint}"/>`;
/** Parede com piso. */
export const room = (w, h, floor, wall, ground, line = 'rgba(0,0,0,.25)') => fill(w, h, wall) + `<rect y="${floor}" width="${w}" height="${h - floor}" fill="${ground}"/><rect y="${floor - 14}" width="${w}" height="14" fill="${line}"/>`;
export const grass = (w, y, color, n = 26) => many(n, () => { const x = rnd(0, w); const yy = y + rnd(0, 90); return `<path d="M${x - 14} ${yy}Q${x - 12} ${yy - 24} ${x - 18} ${yy - 34}Q${x - 4} ${yy - 22} ${x} ${yy}Q${x + 2} ${yy - 30} ${x + 12} ${yy - 40}Q${x + 10} ${yy - 16} ${x + 14} ${yy}Z" fill="${color}"/>`; });
export const bloom = (x, y, r, petal, middle = '#ffd54a', n = 6, sw = 0) => many(n, (i) => { const a = (Math.PI * 2 * i) / n; return O(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, r * 0.5, r * 0.34, petal, sw, (a * 180) / Math.PI); }) + C(x, y, r * 0.32, middle, sw);
export const flowerField = (w, y, h, n, colors) => many(n, (i) => { const yy = y + (i / n) * h; const s = 12 + (i / n) * 20; return bloom(rnd(0, w), yy + rnd(-10, 10), s, colors[i % colors.length]); });
export const tree = (x, y, s, leaf = '#4cae5b', trunk = '#8a5a34') => G(x, y, s, P('M-20 0L-14 -130H14L20 0Z', trunk) + P(scallop(0, -210, 88, 82, 9), leaf) + A(0.25, C(-30, -240, 34, '#fff', 0)));
export const palm = (x, y, s) => G(x, y, s, P('M-18 0Q10 -140 -6 -300H20Q36 -140 22 0Z', '#a9743f') + many(6, (i) => G(6, -300, 1, P('M0 0Q80 -70 170 10Q80 -14 0 0Z', '#3aa35d', 6), i * 36 - 180 + 0)));

/** Rosto para pessoas, bichos e objetos. */
export function face(x, y, s, { eyes = 'open', mouth = 'smile', blush = '#ff8fa3', gap = 34, brow = '' } = {}) {
  const eye = (side) => ({
    open: C(side * gap, 0, 12, K, 0) + C(side * gap + 4, -5, 4.5, '#fff', 0),
    big: C(side * gap, 0, 21, '#fff', 5) + C(side * gap, 2, 10, K, 0) + C(side * gap + 4, -3, 4, '#fff', 0),
    happy: L(`M${side * gap - 14} 5Q${side * gap} -15 ${side * gap + 14} 5`, K, 7),
    sleep: L(`M${side * gap - 14} -2Q${side * gap} 13 ${side * gap + 14} -2`, K, 7),
    tired: C(side * gap, 0, 20, '#fff', 5) + C(side * gap, 7, 8, K, 0) + P(`M${side * gap - 21} 1A21 21 0 0 1 ${side * gap + 21} 1Z`, '#c9a6b8', 5) + L(`M${side * gap - 15} 29Q${side * gap} 38 ${side * gap + 15} 29`, '#8c6a86', 5),
    shock: C(side * gap, -2, 25, '#fff', 6) + C(side * gap, -2, 6, K, 0),
    side: C(side * gap, 0, 20, '#fff', 5) + C(side * gap + 9, 2, 9, K, 0),
    wink: side < 0 ? C(side * gap, 0, 12, K, 0) + C(side * gap + 4, -5, 4.5, '#fff', 0) : L(`M${side * gap - 14} 3Q${side * gap} -12 ${side * gap + 14} 3`, K, 7),
    shades: '', none: '',
  })[eyes];
  const mouths = {
    smile: L('M-22 30Q0 52 22 30', K, 7), grin: P('M-30 26H30Q26 62 0 62T-30 26Z', '#8d2440', 6) + P('M-26 29H26V37H-26Z', '#fff', 0),
    open: P('M-24 28Q0 18 24 28Q26 74 0 74T-24 28Z', '#8d2440', 6) + O(0, 62, 13, 8, '#ff7a90', 0), o: O(0, 44, 13, 17, '#8d2440', 6),
    flat: L('M-18 38H18', K, 7), sad: L('M-20 46Q0 26 20 46', K, 7), wavy: L('M-26 40Q-13 26 0 40T26 40', K, 7), smirk: L('M-14 38Q10 48 26 28', K, 7), none: '',
  };
  const brows = brow === 'angry' ? L(`M${-gap - 18} -34L${-gap + 14} -24M${gap + 18} -34L${gap - 14} -24`, K, 8) : brow === 'up' ? L(`M${-gap - 15} -36Q${-gap} -48 ${-gap + 15} -38M${gap - 15} -38Q${gap} -48 ${gap + 15} -36`, K, 7) : brow === 'sad' ? L(`M${-gap - 16} -26L${-gap + 12} -38M${gap + 16} -26L${gap - 12} -38`, K, 7) : '';
  const shades = eyes === 'shades' ? P(`M${-gap - 30} -14H${gap + 30}L${gap + 22} 18Q${gap} 28 ${gap - 20} 14L6 -4H-6L${-gap + 20} 14Q${-gap} 28 ${-gap - 22} 18Z`, '#1c1426', 6) + L(`M${-gap - 12} -4L${-gap - 18} 10M${gap - 8} -4L${gap - 14} 10`, '#fff', 5) : '';
  return G(x, y, s, (blush ? A(0.6, O(-gap - 20, 26, 14, 9, blush, 0) + O(gap + 20, 26, 14, 9, blush, 0)) : '') + eye(-1) + eye(1) + shades + brows + mouths[mouth]);
}

export const partyHat = (x, y, s, color = '#ff5f8f', dot = '#ffd54a', rot = 0) => G(x, y, s, P('M-46 0L0 -112L46 0Q0 18 -46 0Z', color) + C(-12, -26, 8, dot, 0) + C(14, -18, 8, dot, 0) + C(2, -58, 8, dot, 0) + C(0, -114, 16, dot), rot);
export const crown = (x, y, s, color = '#ffc93c', gem = '#ff4f6d', rot = 0) => G(x, y, s, P('M-70 0L-84 -72L-40 -36L0 -92L40 -36L84 -72L70 0Q0 16 -70 0Z', color) + C(0, -22, 11, gem, 5) + C(-42, -18, 8, '#59c7ff', 4) + C(42, -18, 8, '#59c7ff', 4) + C(0, -96, 10, color, 5) + C(-86, -76, 8, color, 5) + C(86, -76, 8, color, 5), rot);

const hairBack = {
  long: (c) => P('M-92 -430Q-104 -290 -84 -262H84Q104 -290 92 -430Z', c), wavy: (c) => P('M-94 -430Q-126 -360 -100 -320Q-124 -270 -78 -246Q0 -230 78 -246Q124 -270 100 -320Q126 -360 94 -430Z', c),
  bun: (c) => C(0, -528, 40, c), afro: (c) => P(scallop(0, -448, 98, 90, 11), c), pony: (c) => P('M60 -470Q170 -470 150 -340Q140 -290 112 -300Q124 -380 60 -410Z', c), curly: (c) => P(scallop(0, -400, 102, 118, 13), c),
};
const hairFront = {
  short: (c) => P('M-84 -424Q-100 -520 0 -518Q100 -520 84 -424Q70 -474 22 -474Q-54 -470 -84 -424Z', c), long: (c) => P('M-86 -404Q-104 -518 0 -518Q104 -518 86 -404Q74 -470 6 -482Q-60 -466 -86 -404Z', c),
  spiky: (c) => P('M-86 -426L-104 -480L-68 -478L-66 -524L-28 -500L0 -542L26 -502L66 -524L66 -480L104 -480L86 -426Q60 -470 0 -470T-86 -426Z', c), bald: (c) => P('M-84 -410Q-104 -440 -84 -462Q-80 -430 -84 -410ZM84 -410Q104 -440 84 -462Q80 -430 84 -410Z', c),
  fringe: (c) => P('M-86 -410Q-104 -520 0 -518Q104 -520 86 -410L78 -442H-78Z', c), none: () => '',
  boy: (c) => P(scallop(0, -478, 80, 40, 10), c),
};
const FRONT = { long: 'long', wavy: 'long', bun: 'long', afro: 'short', pony: 'fringe', curly: 'long' };

/** Pessoa em pé; a origem é o chão, entre os pés. Mãos em coordenadas dela. */
export function person(x, y, s, o = {}) {
  const { skin = '#f2b98f', hair = '#4a2c22', style = 'short', top = '#ff7a59', pants = '#3b4a8c', shoes = '#fff', body = 'shirt', left = [-120, -200], right = [120, -200], elbowL, elbowR, hold = '', over = '', look = {}, beard = '', belt = '#8a5a34', behind = '', legs = [[-38, -14], [38, -14]], head = 0, sleeve } = o;
  const arm = (side, hand, elbow) => { const [ex, ey] = elbow ?? [side * 100, (hand[1] - 300) / 2 + 20]; return B(`M${side * 52} -300Q${ex} ${ey} ${hand[0]} ${hand[1]}`, sleeve ?? top, 32, 6); };
  const lower = body === 'shirt'
    ? B(`M-30 -170L${legs[0][0]} ${legs[0][1] - 16}`, pants, 40, 6) + B(`M30 -170L${legs[1][0]} ${legs[1][1] - 16}`, pants, 40, 6) + O(legs[0][0] - 8, legs[0][1], 36, 20, shoes) + O(legs[1][0] + 8, legs[1][1], 36, 20, shoes) + P('M-64 -326Q-78 -200 -66 -146Q0 -128 66 -146Q78 -200 64 -326Q0 -356 -64 -326Z', top)
    : body === 'dress' ? B('M-26 -120L-28 -30', skin, 26, 6) + B('M26 -120L28 -30', skin, 26, 6) + O(-34, -14, 32, 17, shoes) + O(34, -14, 32, 17, shoes) + P('M-54 -326Q-60 -240 -112 -108Q0 -72 112 -108Q60 -240 54 -326Q0 -350 -54 -326Z', top)
      : O(-40, -10, 34, 17, belt) + O(40, -10, 34, 17, belt) + P('M-58 -328Q-84 -170 -112 -26Q0 6 112 -26Q84 -170 58 -328Q0 -352 -58 -328Z', top) + (o.stripes ? clip('<path d="M-58 -328Q-84 -170 -112 -26Q0 6 112 -26Q84 -170 58 -328Q0 -352 -58 -328Z"/>', o.stripes.map((c, i) => `<rect x="${-114 + i * (228 / o.stripes.length)}" y="-350" width="${228 / o.stripes.length + 1}" height="360" fill="${c}"/>`).join('')) + P('M-58 -328Q-84 -170 -112 -26Q0 6 112 -26Q84 -170 58 -328Q0 -352 -58 -328Z', 'none') : '') + P('M-78 -196Q0 -174 78 -196L82 -168Q0 -146 -82 -168Z', belt, 6);
  const headArt = R(-20, -362, 40, 50, 14, skin, 6) + C(-82, -416, 17, skin, 6) + C(82, -416, 17, skin, 6) + O(0, -424, 82, 84, skin)
    + (beard ? P('M-80 -410Q-86 -312 0 -302Q86 -312 80 -410Q60 -376 30 -382Q0 -396 -30 -382Q-60 -376 -80 -410Z', beard, 6) : '') + face(0, -420, 1, look) + (hairFront[style in hairBack ? FRONT[style] : style]?.(hair) ?? '');
  return G(x, y, s, behind + (head ? '' : hairBack[style]?.(hair) ?? '') + lower + arm(-1, left, elbowL) + arm(1, right, elbowR) + hold + C(left[0], left[1], 21, skin, 6) + C(right[0], right[1], 21, skin, 6) + (head ? G(0, -330, 1, G(0, 330, 1, (hairBack[style]?.(hair) ?? '') + headArt + (o.hat ?? '')), head) : headArt + (o.hat ?? '')) + over);
}
/** Pano de cabeça das histórias bíblicas. */
export const headscarf = (color, band) => P('M-96 -400Q-116 -526 0 -526Q116 -526 96 -400L112 -300Q92 -290 80 -306L84 -420Q60 -470 0 -470T-84 -420L-80 -306Q-92 -290 -112 -300Z', color) + P('M-92 -446Q0 -496 92 -446L88 -424Q0 -474 -88 -424Z', band, 5);

export const mascotLimbs = (w, h, { left, right, color = K, legs = true, shoe = '#ff5f8f' } = {}) => L(`M${-w} ${-h * 0.55}Q${-w - 60} ${-h * 0.5} ${left?.[0] ?? -w - 70} ${left?.[1] ?? -h * 0.85}M${w} ${-h * 0.55}Q${w + 60} ${-h * 0.5} ${right?.[0] ?? w + 70} ${right?.[1] ?? -h * 0.85}`, color, 15) + C(left?.[0] ?? -w - 70, left?.[1] ?? -h * 0.85, 22, '#fff', 6) + C(right?.[0] ?? w + 70, right?.[1] ?? -h * 0.85, 22, '#fff', 6) + (legs ? L(`M${-w * 0.4} -10V52M${w * 0.4} -10V52`, color, 15) + O(-w * 0.4 - 10, 60, 32, 17, shoe, 6) + O(w * 0.4 + 10, 60, 32, 17, shoe, 6) : '');

// Bichos: a origem é o chão, no meio do corpo.
export const lion = (x, y, s, { eyes = 'happy', mouth = 'none', coat = '#f6b545', mane = '#c4692a', lying = false, hat = '' } = {}) => {
  const head = (hy) => P(scallop(0, hy, 118, 112, 13), mane) + C(-66, hy - 74, 25, coat) + C(66, hy - 74, 25, coat) + O(0, hy, 88, 84, coat) + O(0, hy + 32, 46, 32, '#ffe3b0', 5) + face(0, hy - 14, 1, { eyes, mouth: 'none', gap: 38 }) + P(`M-15 ${hy + 12}H15L0 ${hy + 28}Z`, K, 4) + (mouth === 'open' ? P(`M-20 ${hy + 36}Q0 ${hy + 28} 20 ${hy + 36}Q18 ${hy + 64} 0 ${hy + 64}T-20 ${hy + 36}Z`, '#8d2440', 5) : L(`M0 ${hy + 28}V${hy + 36}Q-12 ${hy + 50} -22 ${hy + 40}M0 ${hy + 36}Q12 ${hy + 50} 22 ${hy + 40}`, K, 6)) + hat;
  return G(x, y, s, lying ? B('M150 -60Q250 -40 236 -120', coat, 16, 6) + C(236, -130, 24, mane) + O(70, -74, 150, 74, coat) + O(-70, -18, 62, 22, coat) + O(70, -18, 62, 22, coat) + G(-50, 0, 1, head(-130)) : B('M90 -50Q200 -40 176 -140', coat, 16, 6) + C(176, -150, 24, mane) + P('M-96 0Q-112 -190 0 -210Q112 -190 96 0Z', coat) + O(0, -90, 52, 74, '#ffe3b0', 0) + O(-52, -10, 44, 22, coat) + O(52, -10, 44, 22, coat) + head(-280));
};
export const sheep = (x, y, s, { eyes = 'open', mouth = 'smile', wool = '#fffaf2', skin = '#4a3a4e', baby = false, flip = 1, extra = '' } = {}) => G(x, y, [s * flip, s], L('M-54 -50V-8M-18 -44V-8M34 -44V-8M66 -50V-8', K, 22) + P(scallop(0, -118, 104, 72, 12), wool) + G(-96, -168, baby ? 1.25 : 1, O(-44, -12, 28, 14, skin, 6, 24) + O(44, -12, 28, 14, skin, 6, -24) + O(0, 6, 44, 52, skin) + face(0, 0, 0.62, { eyes: eyes === 'open' ? 'big' : eyes, mouth: 'none', gap: 32, blush: '#ff8fa3' }) + L('M-12 34Q0 44 12 34', '#fff', 5) + P(scallop(0, -46, 34, 20, 7), wool)) + extra);
export const dog = (x, y, s, { coat = '#d99a5b', ear = '#8c5630', look = {}, hat = '' } = {}) => G(x, y, s, B('M84 -60Q160 -70 150 -140', coat, 20, 6) + P('M-88 0Q-104 -170 0 -196Q104 -170 88 0Z', coat) + O(0, -80, 46, 66, '#fff3df', 0) + O(-48, -10, 42, 21, coat) + O(48, -10, 42, 21, coat) + O(0, -264, 92, 84, coat) + P('M-76 -322Q-150 -320 -138 -214Q-112 -190 -84 -236Z', ear) + P('M76 -322Q150 -320 138 -214Q112 -190 84 -236Z', ear) + O(0, -232, 48, 36, '#fff3df', 5) + face(0, -280, 1, { mouth: 'none', gap: 38, ...look }) + O(0, -252, 17, 12, K, 0) + L('M0 -240V-230Q-13 -214 -24 -224M0 -230Q13 -214 24 -224', K, 6) + P('M-12 -218Q0 -208 12 -218Q14 -190 0 -190T-12 -218Z', '#ff7a90', 5) + R(-62, -192, 124, 22, 11, '#e8425a', 6) + C(0, -164, 15, '#ffd54a', 5) + hat);
export const cat = (x, y, s, { coat = '#8f8aa8', look = {}, hat = '', stripe = '#6b6585' } = {}) => G(x, y, s, B('M76 -30Q170 -20 150 -130Q144 -160 170 -176', coat, 18, 6) + P('M-78 0Q-96 -160 0 -190Q96 -160 78 0Z', coat) + O(0, -70, 40, 58, '#f4f1fb', 0) + O(-42, -9, 38, 18, coat) + O(42, -9, 38, 18, coat) + P('M-82 -270L-84 -364L-30 -324Z', coat) + P('M82 -270L84 -364L30 -324Z', coat) + O(0, -254, 90, 78, coat) + L('M0 -330V-308M-24 -326V-310M24 -326V-310', stripe, 9) + face(0, -262, 1, { mouth: 'none', gap: 38, ...look }) + P('M-10 -240H10L0 -230Z', '#ff8fa3', 4) + L('M0 -230Q-10 -216 -22 -222M0 -230Q10 -216 22 -222M-60 -236L-108 -246M-60 -226L-106 -222M60 -236L108 -246M60 -226L106 -222', K, 5) + hat);
export const bird = (x, y, s, color = '#fff', flip = 1) => G(x, y, [s * flip, s], P('M-60 0Q-40 -44 10 -34Q20 -96 90 -110Q84 -50 50 -20Q90 -10 116 14Q70 30 20 26Q-30 30 -60 0Z', color) + C(-32, -12, 6, K, 0) + P('M-60 -2L-84 6L-58 12Z', '#ffb03a', 4));
export const butterfly = (x, y, s, a = '#ff8fb8', b = '#ffd54a', rot = 0) => G(x, y, s, O(-28, -20, 28, 22, a, 5, 30) + O(28, -20, 28, 22, a, 5, -30) + O(-22, 18, 20, 16, b, 5, -30) + O(22, 18, 20, 16, b, 5, 30) + L('M0 -26V28M0 -26L-12 -46M0 -26L12 -46', K, 7), rot);
export const fish = (x, y, s, color = '#ff9b4a', flip = 1) => G(x, y, [s * flip, s], P('M46 0L96 -36V36Z', color) + O(0, 0, 60, 38, color) + C(-26, -8, 12, '#fff', 4) + C(-28, -7, 5, K, 0) + L('M6 -20Q20 0 6 20', K, 5) + L('M-46 14Q-38 20 -30 16', K, 4));
export const elephant = (x, y, s) => G(x, y, s, P('M-110 0V-150Q-110 -250 10 -250T130 -150V0H76V-60H-54V0Z', '#9db0c9') + O(-96, -236, 84, 78, '#9db0c9') + O(-26, -238, 48, 62, '#b9c9de') + B('M-150 -210Q-206 -170 -190 -90Q-184 -60 -156 -70', '#9db0c9', 32, 6) + face(-108, -248, 0.8, { mouth: 'none', gap: 26 }) + L('M-128 -192Q-110 -178 -94 -192', K, 6));
export const giraffe = (x, y, s, flip = 1) => G(x, y, [s * flip, s], P('M-50 0V-150Q-50 -190 -20 -210L-62 -430H-4L56 -200Q90 -190 90 -150V0H52V-90H-12V0Z', '#ffd06b') + many(7, (i) => C([-20, 40, 66, -28, 10, -38, 30][i], [-130, -160, -110, -330, -250, -390, -110][i], [16, 18, 12, 13, 15, 10, 12][i], '#c98235', 0)) + L('M-46 -500V-540M-18 -500V-540', K, 9) + C(-46, -544, 10, '#c98235', 5) + C(-18, -544, 10, '#c98235', 5) + O(-94, -496, 20, 12, '#ffd06b', 5, -20) + O(-40, -466, 52, 46, '#ffd06b') + O(-64, -446, 36, 26, '#ffe9bd', 5) + face(-40, -480, 0.7, { mouth: 'none', gap: 24 }) + L('M-82 -440Q-66 -428 -52 -440', K, 5));
