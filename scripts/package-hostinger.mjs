// Monta o pacote da hospedagem em hospedagem/conviplay.zip: servidor em um arquivo só, site pronto e migrações.
import { execFile, execFileSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { prerender } from './prerender.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const backend = join(root, 'apps/backend');
const frontend = join(root, 'apps/frontend');
const output = join(root, 'hospedagem');
const app = join(output, 'conviplay');
const zip = join(output, 'conviplay.zip');
const server = join(frontend, 'node_modules/.prerender');
/** Endereço oficial, usado no sitemap e nos links que o Google lê. */
const ORIGIN = 'https://conviplay.com.br';
const run = (cwd, command, ...args) => promisify(execFile)(command, args, { cwd });

rmSync(app, { recursive: true, force: true });
rmSync(zip, { force: true });
mkdirSync(app, { recursive: true });

console.log('1/3 Site e servidor');
await Promise.all([
  run(frontend, 'npx', 'vite', 'build', '--outDir', join(app, 'public'), '--emptyOutDir', '--ssrManifest', '--logLevel', 'error'),
  run(frontend, 'npx', 'vite', 'build', '--ssr', 'src/prerender.ts', '--outDir', server, '--emptyOutDir', '--logLevel', 'error'),
  run(backend, 'pnpm', 'build'),
]);
checkMedia(join(app, 'public'));
const count = await prerender({ site: join(app, 'public'), server, pages: join(app, 'pages'), origin: ORIGIN });
rmSync(server, { recursive: true, force: true });
console.log(`    ${count} páginas públicas`);

const { build } = createRequire(join(backend, 'package.json'))('esbuild');
await build({
  entryPoints: [join(backend, 'dist/main.js')],
  outfile: join(app, 'server.js'),
  bundle: true,
  platform: 'node',
  target: 'node20',
  keepNames: true,
  banner: { js: "process.env.NODE_ENV ||= 'production';" },
  // Partes opcionais do NestJS que o projeto não usa.
  external: ['@nestjs/microservices', '@nestjs/microservices/*', '@nestjs/websockets/*', 'class-validator', 'class-transformer', 'class-transformer/*'],
  logLevel: 'error',
});

console.log('2/3 Configuração');
cpSync(join(backend, 'prisma/migrations'), join(app, 'migrations'), { recursive: true });
writeFileSync(
  join(app, 'package.json'),
  `${JSON.stringify(
    {
      name: 'conviplay',
      version: '1.0.0',
      private: true,
      main: 'server.js',
      scripts: { start: 'node server.js', build: 'node -e ""' },
      // O servidor já leva tudo dentro; o Express fica listado para a hospedagem reconhecer o tipo do projeto.
      dependencies: { express: '^5.3.0' },
      engines: { node: '>=20' },
    },
    null,
    2,
  )}\n`,
);
await run(app, 'npm', 'install', '--package-lock-only', '--no-audit', '--no-fund');

const settings = join(output, 'variaveis.env');
if (!existsSync(settings)) {
  writeFileSync(
    settings,
    `NODE_ENV=production
BASE_URL=https://COLOQUE-O-ENDERECO-DO-SITE
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=
DB_USER=
DB_PASSWORD=
JWT_SECRET=${randomBytes(48).toString('hex')}
INVITE_PRICE_CENTS=1990
PAYMENT_PROVIDER=mercadopago
MERCADOPAGO_ACCESS_TOKEN=
TRUST_PROXY=2
ADMIN_EMAILS=
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_USER=
SMTP_PASSWORD=
`,
    { mode: 0o600 },
  );
}

console.log('3/3 Compactando');
// Músicas e imagens já são comprimidas; insistir nelas só deixaria o processo lento.
execFileSync('zip', ['-q', '-r', '-X', '-n', '.mp3:.webp:.png:.woff2', zip, '.'], { cwd: app });
rmSync(app, { recursive: true, force: true });
console.log(`Pronto: hospedagem/conviplay.zip (${Math.round(statSync(zip).size / 1024 / 1024)} MB)`);

/** Sem o Git LFS, as músicas e imagens viram arquivos de texto e o site sairia quebrado. */
function checkMedia(folder) {
  for (const entry of readdirSync(folder, { recursive: true, withFileTypes: true })) {
    const file = join(entry.parentPath ?? entry.path, entry.name);
    if (entry.isFile() && statSync(file).size < 1024 && readFileSync(file, 'utf8').startsWith('version https://git-lfs')) {
      throw new Error(`${entry.name} não foi baixado. Rode "git lfs pull" e tente de novo`);
    }
  }
}
