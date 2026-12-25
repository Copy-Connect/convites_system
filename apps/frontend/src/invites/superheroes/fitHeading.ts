import type { ObjectDirective } from 'vue';

const MAX_LINE_HEIGHT = 1.25;
const observers = new WeakMap<HTMLElement, ResizeObserver>();

/**
 * Ajusta o título à fonte do tema: reduz o tamanho quando a maior palavra não cabe
 * e corrige a entrelinha, porque cada fonte desenha letras e acentos em altura própria.
 */
function fit(element: HTMLElement) {
  const container = element.parentElement;
  const context = document.createElement('canvas').getContext('2d');
  if (!container || !context) {
    return;
  }

  // Com "reduzir animações", o site aplica uma transição mínima em tudo. Sem desligá-la aqui,
  // a medida partiria do tamanho já reduzido e o título encolheria a cada ajuste.
  element.style.transition = 'none';
  element.style.fontSize = '';
  const style = getComputedStyle(element);
  const box = getComputedStyle(container);
  const available =
    container.clientWidth - parseFloat(box.paddingLeft) - parseFloat(box.paddingRight);
  const size = parseFloat(style.fontSize);
  const tracking = parseFloat(style.letterSpacing) || 0;

  context.font = `${style.fontWeight} ${size}px ${style.fontFamily}`;
  const widest = Math.max(
    ...(element.textContent ?? '')
      .trim()
      .split(/\s+/)
      .map((word) => context.measureText(word).width + tracking * word.length),
  );

  const metrics = context.measureText(element.textContent ?? '');
  const ascent = metrics.actualBoundingBoxAscent;
  const descent = metrics.actualBoundingBoxDescent;
  const lineHeight = ascent + descent + size * 0.08;

  // Fontes muito altas (Liga da Justiça) também encolhem, para o título caber na tela.
  const scale = Math.min(
    1,
    available > 0 ? (available * 0.98) / widest : 1,
    (size * MAX_LINE_HEIGHT) / lineHeight,
  );
  if (scale < 1) {
    element.style.fontSize = `${size * scale}px`;
  }

  const baseline =
    (lineHeight + metrics.fontBoundingBoxAscent - metrics.fontBoundingBoxDescent) / 2;

  element.style.lineHeight = String(lineHeight / size);
  element.style.position = 'relative';
  element.style.top = `${((ascent - baseline) / size).toFixed(3)}em`;
}

export const vFitHeading: ObjectDirective<HTMLElement> = {
  mounted(element) {
    const observer = new ResizeObserver(() => fit(element));
    if (element.parentElement) {
      observer.observe(element.parentElement);
    }
    observers.set(element, observer);

    const { fontFamily } = getComputedStyle(element);
    document.fonts
      .load(`40px ${fontFamily}`, element.textContent ?? undefined)
      .catch(() => undefined)
      .then(() => fit(element));
  },
  updated: fit,
  unmounted(element) {
    observers.get(element)?.disconnect();
  },
};
