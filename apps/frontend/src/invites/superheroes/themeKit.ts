/** Fundo colorido e transparente: o desenho continua alegre e o texto, atrás do qual ele é mais forte, legível. */
export const tint = (rgb: string) =>
  `radial-gradient(ellipse 70% 42% at 40% 38%, rgba(${rgb}, .95), rgba(${rgb}, 0)), linear-gradient(180deg, rgba(${rgb}, .72), rgba(${rgb}, .6) 45%, rgba(${rgb}, .96))`;

/** Frases padrão dos temas que não são de heróis. */
export const partyCopy = {
  entry: 'Oi! Você foi convidado para a minha festa. Toque no botão abaixo para confirmar sua presença.',
  confirmation: (name: string) => `Oba! Sua presença está confirmada na festa de ${name}.`,
};
