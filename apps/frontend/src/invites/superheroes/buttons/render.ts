import type { SuperheroThemeSlug } from '../catalog';
import { buttonArt } from './art';

const gradient = (id: string, colors: readonly string[]) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${colors
    .map((color, index) => `<stop offset="${index / (colors.length - 1)}" stop-color="${color}"/>`)
    .join('')}</linearGradient>`;

/** Monta o SVG do botão. O conteúdo vem só de `art.ts`, nunca de dados do usuário. */
export function renderButtonSvg(slug: SuperheroThemeSlug) {
  const art = buttonArt[slug];
  const id = (name: string) => `hb-${slug}-${name}`;
  const layer = (content = '') => content.replace(/#METAL/g, `#${id('metal')}`);
  const x = art.x ?? 240;
  const y = art.y ?? 92;

  const text = (attrs: string) =>
    `<text class="hb-label" x="${x}" y="${y}" font-size="${art.size}" letter-spacing="${art.tracking ?? 0}" data-max="${art.maxWidth}" text-anchor="middle" dominant-baseline="central" ${attrs}>${art.label}</text>`;

  const echo = art.echo
    ? `<g transform="translate(-8 -4)">${text(`fill="${art.echo[0]}"`)}</g><g transform="translate(8 5)">${text(`fill="${art.echo[1]}"`)}</g>`
    : '';

  return `<svg class="hb-svg hb-${slug}" viewBox="0 0 480 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <defs>${gradient(id('metal'), art.metal)}${gradient(id('fill'), art.fill)}${gradient(id('text'), art.textFill)}
      <linearGradient id="${id('shine')}"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <clipPath id="${id('clip')}"><path d="${art.plate}"/></clipPath></defs>
    ${layer(art.back)}
    <path d="${art.frame}" fill="url(#${id('metal')})" stroke="#000" stroke-opacity=".55" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="${art.plate}" fill="url(#${id('fill')})"/>
    <g clip-path="url(#${id('clip')})">${layer(art.inside)}
      <path class="hb-shine" d="M-90 0H-30L-80 180H-140Z" fill="url(#${id('shine')})"/>
      <path d="${art.plate}" fill="none" stroke="#000" stroke-opacity=".45" stroke-width="7"/></g>
    ${layer(art.front)}
    ${echo}${text(`fill="url(#${id('text')})" stroke="${art.textStroke}" stroke-width="${art.strokeWidth ?? 8}" stroke-linejoin="round" paint-order="stroke"`)}
  </svg>`;
}

/** Reduz a frase se a fonte do tema (ou a reserva) passar da largura da placa. */
export function fitButtonLabel(root: ParentNode) {
  root.querySelectorAll<SVGTextElement>('.hb-label').forEach((label) => {
    label.removeAttribute('transform');
    const max = Number(label.dataset.max);
    const width = label.getComputedTextLength();

    if (width > max) {
      const scale = max / width;
      const x = Number(label.getAttribute('x'));
      const y = Number(label.getAttribute('y'));
      label.setAttribute('transform', `translate(${x} ${y}) scale(${scale}) translate(${-x} ${-y})`);
    }
  });
}
