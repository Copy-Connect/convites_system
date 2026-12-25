/** Formas usadas para desenhar os botões. */
export const range = (count: number) => Array.from({ length: count }, (_, index) => index);

export const star = (cx: number, cy: number, r: number, inner = 0.4, points = 5) =>
  range(points * 2)
    .map((i) => {
      const angle = (Math.PI * i) / points - Math.PI / 2;
      const radius = i % 2 ? r * inner : r;
      return `${(cx + radius * Math.cos(angle)).toFixed(1)},${(cy + radius * Math.sin(angle)).toFixed(1)}`;
    })
    .join(' ');

export const rays = (cx: number, cy: number, r: number, count: number, attrs: string) =>
  `<path ${attrs} d="${range(count)
    .map((i) => {
      const a = (Math.PI * 2 * i) / count;
      const b = a + Math.PI / count;
      return `M${cx} ${cy}L${(cx + r * Math.cos(a)).toFixed(0)} ${(cy + r * Math.sin(a)).toFixed(0)}L${(cx + r * Math.cos(b)).toFixed(0)} ${(cy + r * Math.sin(b)).toFixed(0)}Z`;
    })
    .join('')}"/>`;

/** Teia: fios saindo de um canto, ligados por arcos. */
export const web = (cx: number, cy: number, r: number, from: number, to: number, attrs: string) => {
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

export const gem = (x: number, y: number, r: number, color: string, delay = 0) =>
  `<g class="hb-twinkle" style="animation-delay:${delay}s"><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.15}" fill="${color}" stroke="#2a1c05" stroke-width="2"/><ellipse cx="${x - r * 0.28}" cy="${y - r * 0.42}" rx="${r * 0.34}" ry="${r * 0.24}" fill="#fff" opacity=".85"/></g>`;

export const bolt = (x: number, y: number, s: number, attrs: string) =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M14 0-10 34H4L-8 66 26 24H10L24 0Z" ${attrs}/>`;

/** Retângulo arredondado como caminho, para moldura e placa. */
export const pill = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;

/** Pata de cachorro. */
export const paw = (x: number, y: number, s: number, attrs: string) =>
  `<g transform="translate(${x} ${y}) scale(${s})" ${attrs}><path d="M0-2C9-2 16 8 15 15 14 22 6 21 0 21S-14 22-15 15C-16 8-9-2 0-2Z"/><ellipse cx="-17" cy="-4" rx="5.5" ry="7.5" transform="rotate(-22 -17 -4)"/><ellipse cx="-6.5" cy="-13" rx="5.5" ry="8"/><ellipse cx="6.5" cy="-13" rx="5.5" ry="8"/><ellipse cx="17" cy="-4" rx="5.5" ry="7.5" transform="rotate(22 17 -4)"/></g>`;

/** Flor de cinco pétalas. */
export const flower = (x: number, y: number, r: number, petal: string, middle: string) =>
  `<g stroke="#1c1030" stroke-width="2">${range(5)
    .map((i) => {
      const a = (Math.PI * 2 * i) / 5 - Math.PI / 2;
      return `<circle cx="${(x + r * 0.62 * Math.cos(a)).toFixed(1)}" cy="${(y + r * 0.62 * Math.sin(a)).toFixed(1)}" r="${r * 0.44}" fill="${petal}"/>`;
    })
    .join('')}<circle cx="${x}" cy="${y}" r="${r * 0.34}" fill="${middle}"/></g>`;

/** Placa de cantos cortados. */
export const cut = (x: number, y: number, w: number, h: number, c: number) =>
  `M${x + c} ${y}H${x + w - c}L${x + w} ${y + c}V${y + h - c}L${x + w - c} ${y + h}H${x + c}L${x} ${y + h - c}V${y + c}Z`;

/** Placa com as pontas em bico. */
export const pointed = (x: number, y: number, w: number, h: number, p: number) =>
  `M${x} ${y + h / 2}L${x + p} ${y}H${x + w - p}L${x + w} ${y + h / 2}L${x + w - p} ${y + h}H${x + p}Z`;

export const heart = (x: number, y: number, s: number, attrs: string) =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M0-6C-4-22-26-22-24-6-22 8-6 16 0 24 6 16 22 8 24-6 26-22 4-22 0-6Z" ${attrs}/>`;

export const crown = (x: number, y: number, s: number, attrs: string) =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M-28 18-34-14-16 2 0-24 16 2 34-14 28 18Z" stroke-linejoin="round" ${attrs}/>`;

export const flame = (x: number, y: number, s: number, attrs: string) =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M0 38C-24 38-30 16-16 0-14 10-8 12-6 8-12-12 4-24 6-38 22-20 30 2 24 18 20 34 10 38 0 38Z" ${attrs}/>`;

/** Laço de fita com o nó no centro. */
export const bow = (x: number, y: number, s: number, fill: string, stroke: string) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="${fill}" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"><path d="M0 0C-16-26-44-30-46-16-50 0-48 18-42 24-30 30-12 14 0 0Z"/><path d="M0 0C16-26 44-30 46-16 50 0 48 18 42 24 30 30 12 14 0 0Z"/><ellipse rx="11" ry="13"/></g>`;

/** Brilho de quatro pontas que pisca. */
export const spark = (x: number, y: number, r: number, fill = '#fff', delay = 0) =>
  `<polygon class="hb-twinkle" style="animation-delay:${delay}s" points="${star(x, y, r, 0.24, 4)}" fill="${fill}"/>`;

/** Bolhas subindo; cada item é x, y e raio. */
export const bubbles = (items: Array<[number, number, number]>) =>
  `<g fill="#d8fbff" fill-opacity=".4" stroke="#fff" stroke-width="1.8">${items
    .map(([x, y, r], i) => `<circle class="hb-rise" style="animation-delay:${(i * 0.7).toFixed(1)}s" cx="${x}" cy="${y}" r="${r}"/>`)
    .join('')}</g>`;

/** Quadriculado de `cols` por `rows`, pintando uma casa sim e outra não. */
export const checker = (x: number, y: number, size: number, cols: number, rows: number, attrs: string) =>
  `<path ${attrs} d="${range(rows)
    .flatMap((r) => range(cols).filter((c) => (r + c) % 2 === 0).map((c) => `M${x + c * size} ${y + r * size}h${size}v${size}h-${size}z`))
    .join('')}"/>`;

/** Bolinhas em fileiras alternadas. */
export const dots = (x: number, y: number, step: number, cols: number, rows: number, r: number, attrs: string) =>
  `<g ${attrs}>${range(rows)
    .flatMap((row) => range(cols).map((c) => `<circle cx="${x + c * step + (row % 2) * (step / 2)}" cy="${y + row * step * 0.8}" r="${r}"/>`))
    .join('')}</g>`;
