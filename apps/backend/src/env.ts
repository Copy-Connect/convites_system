import { existsSync } from 'fs';
import { join } from 'path';

// Precisa ser o primeiro import do main.ts: alguns módulos leem process.env ao serem carregados.
// Variáveis já definidas no servidor têm prioridade sobre o arquivo.
const file = join(__dirname, '..', '.env');

if (existsSync(file)) {
  process.loadEnvFile(file);
}
