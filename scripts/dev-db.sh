#!/usr/bin/env bash
# Liga o banco MySQL (MariaDB) do desenvolvimento, só para esta máquina. Os dados ficam em apps/backend/.mysql-data.
set -euo pipefail

data="$(cd "$(dirname "$0")/.." && pwd)/apps/backend/.mysql-data"
socket="${TMPDIR:-/tmp}/convites-mysql.sock"
port="${DEV_DB_PORT:-3306}"

if mariadb-admin --no-defaults --socket="$socket" -u root ping >/dev/null 2>&1; then
  exit 0
fi

if ! command -v mariadbd >/dev/null; then
  echo 'O MariaDB não está instalado. Reconstrua o Dev Container ou rode: sudo apt-get install -y mariadb-server' >&2
  exit 1
fi

if [ ! -d "$data/mysql" ]; then
  mariadb-install-db --no-defaults --datadir="$data" --auth-root-authentication-method=normal --skip-test-db >/dev/null
fi

setsid nohup mariadbd --no-defaults --datadir="$data" --socket="$socket" --pid-file="$data/mysql.pid" \
  --bind-address=127.0.0.1 --port="$port" --max-allowed-packet=64M \
  --character-set-server=utf8mb4 --collation-server=utf8mb4_unicode_ci \
  >"$data/mysql.log" 2>&1 </dev/null &

for _ in $(seq 60); do
  if mariadb-admin --no-defaults --socket="$socket" -u root ping >/dev/null 2>&1; then
    mariadb --no-defaults --socket="$socket" -u root <<'SQL'
CREATE DATABASE IF NOT EXISTS convites CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS 'convites'@'localhost' IDENTIFIED BY 'convites';
CREATE USER IF NOT EXISTS 'convites'@'127.0.0.1' IDENTIFIED BY 'convites';
GRANT ALL PRIVILEGES ON *.* TO 'convites'@'localhost';
GRANT ALL PRIVILEGES ON *.* TO 'convites'@'127.0.0.1';
SQL
    echo "Banco de desenvolvimento ligado na porta $port"
    exit 0
  fi
  sleep 0.5
done

echo "O banco não ligou. Veja $data/mysql.log" >&2
exit 1
