// Compõe e grava as músicas dos temas próprios em assets/music/Novos.
// Precisa de FLUIDSYNTH, SOUNDFONT (FluidR3_GM.sf2, licença MIT) e FFMPEG com o caminho de cada programa.
// Uso: node scripts/musica-temas/compor.mjs [tema ...]     Só conferir as notas: --conferir
import { execFile } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { estilos, percussao } from './estilos.mjs';
import { musicas } from './musicas.mjs';

const run = promisify(execFile);
const saida = join(dirname(fileURLToPath(import.meta.url)), '../../apps/frontend/src/assets/music/Novos');
const PPQ = 480;
const SEMI = PPQ / 4;
/** Mesma altura das outras músicas do site, em LUFS. */
const VOLUME = -17.7;
const escalas = { maj: [0, 2, 4, 5, 7, 9, 11], min: [0, 2, 3, 5, 7, 8, 10], harm: [0, 2, 3, 5, 7, 8, 11], dor: [0, 2, 3, 5, 7, 9, 10], mix: [0, 2, 4, 5, 7, 9, 10], phr: [0, 1, 4, 5, 7, 8, 10] };
const tipos = { '': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], M7: [0, 4, 7, 11], m6: [0, 3, 7, 9], dim: [0, 3, 6, 9] };
const mod = (n) => ((n % 12) + 12) % 12;

function sorteio(texto) {
  let n = [...texto].reduce((s, c) => (s * 31 + c.charCodeAt(0)) >>> 0, 7);
  return () => ((n = (Math.imul(n, 1664525) + 1013904223) >>> 0) / 2 ** 32);
}

function lerAcorde(texto, m) {
  const [, sinal, grau, tipo] = texto.match(/^([#b]?)(\d)(.*)$/);
  // Em menor, "b7" é o sétimo grau natural mesmo quando a escala usa a sensível.
  const base = sinal ? escalas.maj[grau - 1] + (sinal === '#' ? 1 : -1) : escalas[m.escala][grau - 1];
  if (!tipos[tipo]) throw new Error(`Acorde ${texto}`);
  return { raiz: m.tom + base, notas: tipos[tipo].map((n) => mod(m.tom + base + n)) };
}

/** Transforma "1.3.|5---" em notas com início e duração. */
function lerMelodia(texto, m, partes) {
  const escala = escalas[m.escala];
  const graus = { q: 5, w: 6, e: 7, 8: 1, 9: 2, 0: 3, a: 4, b: 5 };
  const notas = [];
  texto.split('|').forEach((compasso, c) => {
    const letras = compasso.replace(/[#_]/g, '').length;
    if (partes % letras) throw new Error(`Compasso ${c + 1} com ${letras} partes: ${compasso}`);
    const passo = partes / letras;
    let casa = 0;
    let alterar = 0;
    for (const letra of compasso) {
      if (letra === '#' || letra === '_') { alterar = letra === '#' ? 1 : -1; continue; }
      const ultima = notas[notas.length - 1];
      const inicio = c * partes + casa * passo;
      if (letra === '-') { if (ultima && ultima.inicio + ultima.dura === inicio) ultima.dura += passo; }
      else if (letra !== '.') {
        const oitava = 'qwe'.includes(letra) ? -12 : '890ab'.includes(letra) ? 12 : 0;
        notas.push({ inicio, dura: passo, nota: m.tom + escala[(graus[letra] ?? +letra) - 1] + oitava + alterar, alterada: !!alterar });
        alterar = 0;
      }
      casa++;
    }
  });
  return notas;
}

function lerParte([acordes, melodia], m, partes) {
  const lista = acordes.split(' ').map((c) => c.split(',').map((a) => lerAcorde(a, m)));
  const compassos = melodia.split('|').length;
  if (lista.length !== compassos) throw new Error(`${lista.length} acordes para ${compassos} compassos`);
  return { acordes: lista, notas: lerMelodia(melodia, m, partes), compassos };
}

const acordeEm = (compasso, casa, partes) => compasso[Math.min(compasso.length - 1, Math.floor((casa / partes) * compasso.length))];

/** Notas do acorde perto de uma altura, do grave ao agudo. */
function abrir(acorde, centro, quantas) {
  const notas = [];
  for (let n = centro - 6; notas.length < quantas; n++) if (acorde.notas.includes(mod(n))) notas.push(n);
  return notas;
}

/** `so` limita os instrumentos gravados; serve para medir o equilíbrio entre a melodia (0 e 1) e o resto. */
export function compor(nome, so) {
  const m = { escala: 'maj', forma: 'iABAe', volSolo: 88, oitava: 0, realce: 0, ...musicas[nome] };
  const e = estilos[m.estilo];
  const partes = e.partes ?? 16;
  const A = lerParte(m.A, m, partes);
  const B = lerParte(m.B, m, partes);
  const acaso = sorteio(nome);
  const eventos = [];
  const problemas = [];
  const suingue = (casa) => (e.suingue && casa % 4 === 2 ? SEMI * 0.66 : 0);
  const tocar = (canal, nota, inicio, dura, forca) => {
    if (so && !so.includes(canal)) return;
    const t = Math.max(0, Math.round(inicio * SEMI + suingue(inicio % partes) + (canal === 9 ? 0 : acaso() * 8)));
    const v = Math.max(1, Math.min(127, Math.round(forca + (acaso() - 0.5) * 10)));
    eventos.push([t, 1, 0x90 | canal, nota, v], [t + Math.max(30, Math.round(dura * SEMI * 0.96)), 0, 0x80 | canal, nota, 0]);
  };

  // Confere se a melodia repousa sobre o acorde: nota longa um semitom acima dele soa errada.
  for (const [letra, parte] of [['A', A], ['B', B]]) {
    for (const n of parte.notas) {
      const casa = n.inicio % partes;
      const acorde = acordeEm(parte.acordes[Math.floor(n.inicio / partes)], casa, partes);
      const dentro = acorde.notas.includes(mod(n.nota));
      const choque = !dentro && acorde.notas.includes(mod(n.nota - 1));
      if ((choque && n.dura >= partes / 8 && (casa % (partes / 4) === 0 || n.dura > partes / 8)) || (!dentro && n.dura >= partes / 2)) {
        problemas.push(`${letra}${Math.floor(n.inicio / partes) + 1} casa ${casa}: ${choque ? 'choque' : 'nota de fora'}`);
      }
    }
  }

  // No padrão MIDI, o volume de um canal em decibéis é 40 x log10(volume / 127).
  const nivel = (base, db) => Math.round(Math.min(127, base * 10 ** (db / 40)));
  const sobe = Math.min(4, m.realce);
  const banda = nivel(100, sobe - m.realce);
  const canais = [[0, m.solo, 64, nivel(100, sobe)], [1, m.dupla, 78, nivel(82, sobe)], [2, e.prog, 64, banda], ...e.comp.map((c, i) => [3 + i, c.prog, c.pan, banda])];
  if (e.pad) canais.push([6, e.pad.prog, 64, banda]);
  eventos.push([0, -1, 0xb9, 7, banda]);
  for (const [canal, prog, pan, vol] of canais) eventos.push([0, -1, 0xc0 | canal, prog], [0, -1, 0xb0 | canal, 10, pan], [0, -1, 0xb0 | canal, 7, vol], [0, -1, 0xb0 | canal, 91, canal === 2 ? 15 : 60]);

  let inicio = 0;
  const secoes = [...m.forma];
  secoes.forEach((secao, ordem) => {
    if (secao === 'e') {
      // Fim: acorde de repouso, com espaço para o som sumir antes de a música recomeçar.
      const fim = lerAcorde(m.escala === 'maj' || m.escala === 'mix' || m.escala === 'phr' ? '1' : '1m', m);
      if (/ 1$/.test(m.B[0]) && !m.forma.includes('BA')) fim.notas = lerAcorde('1', m).notas;
      tocar(2, grave(fim, 1), inicio, partes * 0.9, e.volBaixo ?? 88);
      e.comp.forEach((c, i) => abrir(fim, c.centro, 4).forEach((n, k) => tocar(3 + i, n, inicio + k * 0.12, partes * 0.9, c.vol)));
      if (e.pad) abrir(fim, 62, 3).forEach((n) => tocar(6, n, inicio, partes, e.pad.vol));
      if (Object.keys(e.bateria).length > 1) tocar(9, e.prato ? percussao.prato : percussao.triangulo, inicio, 4, 70);
      inicio += partes * 1.25;
      return;
    }
    const parte = secao === 'B' ? B : A;
    const entrada = secao === 'i';
    const volta = secao === 'A' && ordem > 1;
    // A entrada usa os dois últimos compassos do A, que pedem o começo da melodia.
    const de = entrada ? parte.compassos - 2 : 0;
    for (let c = de; c < parte.compassos; c++) {
      const base = inicio + (c - de) * partes;
      const virada = c === parte.compassos - 1 && !entrada;
      const cheio = entrada ? 0.8 : secao === 'B' || volta ? 1.06 : 0.95;
      const baixo = e.baixo;
      for (let casa = 0; casa < partes; casa++) {
        const acorde = acordeEm(parte.acordes[c], casa, partes);
        const grau = baixo[casa];
        if (/\d/.test(grau)) tocar(2, grave(acorde, +grau), base + casa, segura(baixo, casa), (e.volBaixo ?? 90) * cheio);
        e.comp.forEach((padrao, i) => {
          const letra = padrao.pat[casa];
          if ('.-'.includes(letra) || (entrada && i > 0 && c === de)) return;
          const dura = segura(padrao.pat, casa);
          if (padrao.tipo === 'arp') return tocar(3 + i, abrir(acorde, padrao.centro, 6)[letra - 1], base + casa, dura + 1.5, padrao.vol * cheio * (casa % 4 ? 0.9 : 1.05));
          const violao = padrao.prog >= 24 && padrao.prog <= 28;
          abrir(acorde, padrao.centro, 4).forEach((n, k) => tocar(3 + i, n, base + casa + (violao ? k * 0.07 : 0), dura, padrao.vol * cheio * (letra === 'o' ? 0.68 : 1)));
        });
        for (const [peca, pat] of Object.entries(e.bateria)) {
          if (pat[casa] === '.' || pat[casa] === '-' || (entrada && ['bumbo', 'caixa', 'palma', 'prato'].includes(peca) && c === de)) continue;
          if (virada && casa >= partes - 4 && ['caixa', 'palma'].includes(peca)) continue;
          tocar(9, percussao[peca], base + casa, 1, (pat[casa] === 'o' ? 44 : 74) * cheio);
        }
        if (virada && casa >= partes - 4 && e.bateria.caixa) tocar(9, [percussao.caixa, percussao.tomA, percussao.tomM, percussao.tomG][casa - partes + 4], base + casa, 1, 62 + (casa - partes + 4) * 7);
      }
      if (e.pad) parte.acordes[c].forEach((a, i, lista) => abrir(a, 62, 3).forEach((n) => tocar(6, n, base + (i * partes) / lista.length, partes / lista.length, e.pad.vol * cheio)));
    }
    if (!entrada) {
      if (e.prato) tocar(9, percussao.prato, inicio, 4, 72);
      for (const n of parte.notas) {
        const casa = n.inicio % partes;
        const acorde = acordeEm(parte.acordes[Math.floor(n.inicio / partes)], casa, partes);
        const forca = m.volSolo * (casa === 0 ? 1.08 : casa % 4 ? 0.92 : 1);
        const altura = n.nota + 12 * m.oitava;
        tocar(0, altura, inicio + n.inicio, n.dura, forca);
        // Segunda voz: a nota do acorde logo abaixo, no refrão e na volta.
        if ((secao === 'B' || volta) && n.dura >= partes / 8) {
          let segunda = altura - 3;
          while (!acorde.notas.includes(mod(segunda))) segunda--;
          tocar(1, segunda, inicio + n.inicio, n.dura, m.volSolo * 0.62);
        }
      }
    }
    inicio += (parte.compassos - de) * partes;
  });
  const segundos = ((inicio * SEMI) / PPQ) * (60 / m.bpm);
  return { midi: escrever(eventos, m.bpm), segundos, problemas };

  function grave(acorde, grau) {
    const raiz = 36 + mod(acorde.raiz - 40) + 4;
    const quinta = [6, 7, 8].find((n) => acorde.notas.includes(mod(acorde.raiz + n))) ?? 7;
    const terca = acorde.notas.includes(mod(acorde.raiz + 4)) ? 4 : 3;
    return grau === 1 ? raiz : grau === 8 ? raiz + 12 : grau === 3 ? raiz + terca : raiz + quinta > 50 ? raiz + quinta - 12 : raiz + quinta;
  }
}

function segura(pat, casa) {
  let n = 1;
  while (pat[casa + n] === '-') n++;
  return n;
}

function escrever(eventos, bpm) {
  const varlen = (n) => { const b = [n & 127]; while ((n >>= 7)) b.unshift((n & 127) | 128); return b; };
  const mpq = Math.round(60e6 / bpm);
  const bytes = [0, 0xff, 0x51, 3, mpq >> 16, (mpq >> 8) & 255, mpq & 255];
  let agora = 0;
  eventos.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  for (const [t, , ...dados] of eventos) { bytes.push(...varlen(t - agora), ...dados); agora = t; }
  bytes.push(0, 0xff, 0x2f, 0);
  const n32 = (n) => [n >>> 24, (n >> 16) & 255, (n >> 8) & 255, n & 255];
  return Buffer.from([...Buffer.from('MThd'), 0, 0, 0, 6, 0, 0, 0, 1, PPQ >> 8, PPQ & 255, ...Buffer.from('MTrk'), ...n32(bytes.length), ...bytes]);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const argumentos = process.argv.slice(2);
  const conferir = argumentos.includes('--conferir');
  const pedidos = argumentos.filter((a) => !a.startsWith('--'));
  const fila = (pedidos.length ? pedidos : Object.keys(musicas)).map((nome) => [nome, compor(nome)]);
  let erros = 0;
  for (const [nome, { segundos, problemas }] of fila) {
    if (problemas.length) erros++;
    if (problemas.length || conferir) console.log(`${nome} ${Math.round(segundos)}s ${problemas.join(' | ')}`);
  }
  console.log(`${fila.length} músicas, ${erros} para rever`);

  if (!conferir) {
    const { FLUIDSYNTH = 'fluidsynth', SOUNDFONT = 'FluidR3_GM.sf2', FFMPEG = 'ffmpeg' } = process.env;
    const temp = join(tmpdir(), 'musica-temas');
    mkdirSync(temp, { recursive: true });
    await Promise.all(Array.from({ length: 6 }, async () => {
      for (let item = fila.shift(); item; item = fila.shift()) {
        const [nome, { midi, segundos }] = item;
        const base = join(temp, nome);
        writeFileSync(`${base}.mid`, midi);
        await run(FLUIDSYNTH, ['-ni', '-g', '0.5', '-r', '44100', '-o', 'synth.reverb.room-size=0.55', '-o', 'synth.reverb.level=0.5', '-o', 'synth.chorus.active=0', '-F', `${base}.wav`, SOUNDFONT, `${base}.mid`]);
        const fim = segundos + 0.6;
        const filtro = `atrim=0:${fim},highpass=f=35,acompressor=threshold=-20dB:ratio=2.2:attack=15:release=180:makeup=2`;
        const { stderr } = await run(FFMPEG, ['-hide_banner', '-i', `${base}.wav`, '-af', `${filtro},ebur128`, '-f', 'null', '-']);
        const volume = VOLUME - stderr.match(/Integrated[\s\S]*?I:\s+(-?[\d.]+)/)[1];
        await run(FFMPEG, ['-y', '-loglevel', 'error', '-i', `${base}.wav`, '-af', `${filtro},volume=${volume}dB,alimiter=limit=0.84:level=false,afade=t=out:st=${fim - 1.6}:d=1.6`, '-ar', '44100', '-b:a', '128k', '-map_metadata', '-1', join(saida, `${nome}.mp3`)]);
      }
    }));
    rmSync(temp, { recursive: true, force: true });
  }
}
