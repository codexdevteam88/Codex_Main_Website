#!/usr/bin/env bash
# Codex CMS — MySQL backup via mysqldump inside the production MySQL container
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
cd "${PROJECT_ROOT}"

COMPOSE_FILE="docker-compose.prod.yml"
ENV_FILE=".env.production"
BACKUP_DIR="${PROJECT_ROOT}/backups"
TIMESTAMP="$(date +%Y%m%d_%H%M%S)"

if [ ! -f "${ENV_FILE}" ]; then
  echo "Missing ${ENV_FILE}"
  exit 1
fi

set -a
# shellcheck disable=SC1090
source "${ENV_FILE}"
set +a

mkdir -p "${BACKUP_DIR}"
OUTPUT_FILE="${BACKUP_DIR}/codex_cms_${TIMESTAMP}.sql.gz"

echo "==> Creating backup: ${OUTPUT_FILE}"
docker compose -f "${COMPOSE_FILE}" --env-file "${ENV_FILE}" exec -T mysql \
  mysqldump -u"${MYSQL_USER}" -p"${MYSQL_PASSWORD}" "${MYSQL_DATABASE}" \
  | gzip > "${OUTPUT_FILE}"

echo "==> Backup complete ($(du -h "${OUTPUT_FILE}" | cut -f1))"

# Keep last 14 daily backups (optional retention)
find "${BACKUP_DIR}" -name 'codex_cms_*.sql.gz' -type f -mtime +14 -delete 2>/dev/null || true
