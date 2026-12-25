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
