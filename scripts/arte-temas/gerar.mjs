// Gera os fundos dos temas próprios: celular (1080x1920), computador (1920x1080) e miniatura (450x800), em WebP.
// Uso: node gerar.mjs [nomes dos temas]. Precisa do pacote playwright com o Chromium (PLAYWRIGHT indica onde está).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { G, reset, takeDefs } from './kit.mjs';
import { adultos } from './adultos.mjs';
import * as fe from './evangelicos.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const assets = join(here, '../../apps/frontend/src/assets');
const { chromium } = createRequire(process.env.PLAYWRIGHT ?? import.meta.url)('playwright');
const font = readFileSync(join(assets, 'fonts/site/fredoka.woff2'), 'base64');
const groups = { Adultos: adultos, Evangelicos: fe.evangelicos, 'Evangelicos infantis': fe.infantis };

function draw(scene, w, h) {
  reset();
  // No celular a cena fica embaixo do texto; no computador, à direita.
  const [x, y, s] = w < h ? [54, 1066, 1.08] : [930, 176, 1.06];
  const g = y + 760 * s;
  const body = scene.bg({ w, h, g, x: x + 450 * s, mobile: w < h }) + G(x, y, s, scene.art()) + (scene.front?.({ w, h, g }) ?? '');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs><style>@font-face{font-family:Fredoka;font-weight:300 700;src:url(data:font/woff2;base64,${font})}</style>${takeDefs()}</defs>${body}</svg>`;
}

const only = process.argv.slice(2);
const browser = await chromium.launch();
const jobs = Object.entries(groups).flatMap(([group, scenes]) => Object.entries(scenes).filter(([slug]) => !only.length || only.includes(slug)).map(([slug, scene]) => ({ group, slug, scene })));

await Promise.all(range(4).map(async () => {
  const page = await browser.newPage();
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    const { group, slug, scene } = job;
    const files = [
      [join(assets, 'images/Mobile', group, `${slug}.webp`), draw(scene, 1080, 1920), 1080, 1920],
      [join(assets, 'images/Desktop', group, `${slug}.webp`), draw(scene, 1920, 1080), 1920, 1080],
      [join(assets, 'images/previews', `${slug}.webp`), draw(scene, 1080, 1920), 450, 800],
    ];
    for (const [file, svg, w, h] of files) {
      const data = await page.evaluate(async ([source, width, height]) => {
        const image = new Image();
        image.src = URL.createObjectURL(new Blob([source], { type: 'image/svg+xml' }));
        await image.decode();
        const canvas = Object.assign(document.createElement('canvas'), { width, height });
        const context = canvas.getContext('2d');
        // A primeira pintura pode sair antes de a letra carregar.
        context.drawImage(image, 0, 0, width, height);
        await new Promise((done) => setTimeout(done, 60));
        context.drawImage(image, 0, 0, width, height);
        return canvas.toDataURL('image/webp', 0.88).split(',')[1];
      }, [svg, w, h]).catch((error) => { throw new Error(`${slug}: ${error.message}`); });
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, Buffer.from(data, 'base64'));
    }
  }
}));
await browser.close();

function range(n) { return Array.from({ length: n }, (_, i) => i); }
