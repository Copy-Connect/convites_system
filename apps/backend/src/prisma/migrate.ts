import { Logger } from '@nestjs/common';
import { createHash, randomUUID } from 'crypto';
import { existsSync, readdirSync, readFileSync } from 'fs';
import { createConnection } from 'mariadb';
import { join } from 'path';
import { getDatabaseConfig } from '../env';

const LOCK = 'convites_migrations';
// Nasceu com data anterior à da criação das tabelas; bancos que já a aplicaram guardam o nome antigo.
const RENAMED = { from: '20261226014027_pedidos_e_seguranca', to: '20261226140000_pedidos_e_seguranca' };

/**
 * Cria e atualiza as tabelas quando o servidor sobe, porque a hospedagem não tem uma etapa para isso.
 * Usa a mesma tabela de controle do Prisma: `prisma migrate` continua funcionando no desenvolvimento.
 */
export async function runMigrations() {
  const logger = new Logger('Banco de dados');
  const folder = [join(__dirname, 'migrations'), join(__dirname, '..', '..', 'prisma', 'migrations')].find(existsSync);
  if (!folder) {
    throw new Error('A pasta "migrations" não foi encontrada');
  }

  const connection = await createConnection({ ...getDatabaseConfig(), multipleStatements: true });
  try {
    // A hospedagem pode iniciar dois processos juntos: só um atualiza por vez.
    const [lock] = await connection.query('SELECT GET_LOCK(?, 60) AS ok', [LOCK]);
    if (Number(lock.ok) !== 1) {
      throw new Error('Outra atualização do banco não terminou');
    }

    await connection.query(`CREATE TABLE IF NOT EXISTS _prisma_migrations (
      id VARCHAR(36) NOT NULL PRIMARY KEY,
      checksum VARCHAR(64) NOT NULL,
      finished_at DATETIME(3) NULL,
      migration_name VARCHAR(255) NOT NULL,
      logs TEXT NULL,
      rolled_back_at DATETIME(3) NULL,
      started_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
      applied_steps_count INTEGER UNSIGNED NOT NULL DEFAULT 0
    ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);

    await connection.query('UPDATE _prisma_migrations SET migration_name = ? WHERE migration_name = ?', [
      RENAMED.to,
      RENAMED.from,
    ]);

    const rows: Array<{ migration_name: string; finished_at: Date | null }> = await connection.query(
      'SELECT migration_name, finished_at FROM _prisma_migrations WHERE rolled_back_at IS NULL',
    );
    const failed = rows.find((row) => !row.finished_at);
    if (failed) {
      throw new Error(`A atualização ${failed.migration_name} parou no meio e precisa ser corrigida à mão`);
    }

    const applied = new Set(rows.map((row) => row.migration_name));
    const pending = readdirSync(folder, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && !applied.has(entry.name))
      .map((entry) => entry.name)
      .sort();

    for (const name of pending) {
      const sql = readFileSync(join(folder, name, 'migration.sql'), 'utf8');
      const id = randomUUID();
      await connection.query('INSERT INTO _prisma_migrations (id, checksum, migration_name) VALUES (?, ?, ?)', [
        id,
        createHash('sha256').update(sql).digest('hex'),
        name,
      ]);
      await connection.query(sql);
      await connection.query(
        'UPDATE _prisma_migrations SET finished_at = CURRENT_TIMESTAMP(3), applied_steps_count = 1 WHERE id = ?',
        [id],
      );
      logger.log(`Atualização aplicada: ${name}`);
    }
  } finally {
    // Fechar a conexão também solta a trava.
    await connection.end();
  }
}
