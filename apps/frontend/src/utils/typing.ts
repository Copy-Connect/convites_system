const TEXT_FIELD = 'textarea, input:not([type=checkbox], [type=radio], [type=file], [type=range], [type=button], [type=submit])';
// Tempo para o toque em um botão terminar antes de as barras voltarem e mudarem a página de lugar.
const RETURN_DELAY_MS = 250;

/** No celular, marca a página com "typing" enquanto o teclado está aberto: as barras fixas saem da frente do formulário. */
export function watchTyping() {
  if (!window.matchMedia('(pointer: coarse)').matches) {
    return;
  }

  let timer: number | undefined;
  document.addEventListener('focusin', ({ target }) => {
    if (target instanceof Element && target.matches(TEXT_FIELD)) {
      clearTimeout(timer);
      document.documentElement.classList.add('typing');
    }
  });
  document.addEventListener('focusout', () => {
    clearTimeout(timer);
    timer = window.setTimeout(() => document.documentElement.classList.remove('typing'), RETURN_DELAY_MS);
  });
}
