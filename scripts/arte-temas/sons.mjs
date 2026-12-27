// Cria os sons curtos do botão de abertura dos temas próprios. Uso: node sons.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const out = fileURLToPath(new URL('../../apps/frontend/src/assets/sound/Novos/', import.meta.url));
const RATE = 22050;
const { sin, exp, PI, max, min, abs, floor } = Math;

/** Nota com harmônicos ([múltiplo, volume]) que some aos poucos. */
const note = (f, at, decay, vol, parts = [[1, 1]]) => (t) => {
  const s = t - at;
  return s < 0 ? 0 : vol * min(1, s * 400) * parts.reduce((sum, [k, v]) => sum + v * sin(2 * PI * f * k * s) * exp(-s * decay * (1 + k * 0.25)), 0);
};
const noise = (at, decay, vol) => { let last = 0; return (t) => { const s = t - at; if (s < 0) return 0; const r = Math.random() * 2 - 1; const high = r - last; last = r; return vol * high * exp(-s * decay); }; };
const slide = (from, to, at, len, vol) => (t) => { const s = t - at; return s < 0 || s > len ? 0 : vol * sin(2 * PI * (from * s + ((to - from) * s * s) / (2 * len))) * sin((PI * s) / len); };

const glass = [[1, 1], [2.76, 0.5], [5.4, 0.25]];
const string = [[1, 1], [2, 0.5], [3, 0.3], [4, 0.15]];
const bell = [[1, 1], [2, 0.4], [3.01, 0.25]];
const arpeggio = (list, gap, decay, vol, parts) => list.map((f, i) => note(f, i * gap, decay, vol, parts));

const sounds = {
  brinde: [0.9, [note(1850, 0, 7, 0.4, glass), note(2310, 0.05, 6, 0.35, glass), noise(0, 90, 0.2)]],
  caixa: [1, [noise(0, 60, 0.3), note(320, 0, 40, 0.4), ...arpeggio([1568, 2093], 0.12, 5, 0.35, bell)]],
  camera: [0.45, [noise(0, 120, 0.6), noise(0.11, 90, 0.5), note(180, 0, 70, 0.3), note(240, 0.11, 70, 0.3)]],
  pop: [0.5, [slide(280, 900, 0, 0.09, 0.7), slide(420, 1300, 0.14, 0.09, 0.6)]],
  aviso: [1, arpeggio([784, 988, 1319], 0.12, 5, 0.4, bell)],
  harpa: [1.7, arpeggio([392, 494, 587, 784, 988, 1175, 1568], 0.075, 3, 0.26, string)],
  violao: [1.6, arpeggio([165, 247, 330, 415, 494, 659], 0.028, 3, 0.28, string)],
  sininho: [1.5, arpeggio([1047, 1319, 1568, 2093, 2637], 0.09, 3.5, 0.26, bell)],
};

mkdirSync(out, { recursive: true });
for (const [name, [length, layers]] of Object.entries(sounds)) {
  const data = Array.from({ length: floor(length * RATE) }, (_, i) => { const t = i / RATE; return layers.reduce((sum, layer) => sum + layer(t), 0) * min(1, (length - t) * 12); });
  const gain = 0.8 / data.reduce((peak, v) => max(peak, abs(v)), 0);
  const file = Buffer.alloc(44 + data.length * 2);
  file.write('RIFF', 0); file.writeUInt32LE(36 + data.length * 2, 4); file.write('WAVEfmt ', 8);
  file.writeUInt32LE(16, 16); file.writeUInt16LE(1, 20); file.writeUInt16LE(1, 22); file.writeUInt32LE(RATE, 24); file.writeUInt32LE(RATE * 2, 28); file.writeUInt16LE(2, 32); file.writeUInt16LE(16, 34);
  file.write('data', 36); file.writeUInt32LE(data.length * 2, 40);
  data.forEach((v, i) => file.writeInt16LE(floor(v * gain * 32767), 44 + i * 2));
  writeFileSync(`${out}${name}.wav`, file);
}
