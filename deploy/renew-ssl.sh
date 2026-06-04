#!/usr/bin/env bash
# Codex CMS — renew Let's Encrypt certificates and reload Nginx
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
cd "${PROJECT_ROOT}"

COMPOSE_FILE="docker-compose.prod.yml"
ENV_FILE=".env.production"

docker compose -f "${COMPOSE_FILE}" --env-file "${ENV_FILE}" --profile certbot run --rm certbot renew
docker compose -f "${COMPOSE_FILE}" --env-file "${ENV_FILE}" exec nginx nginx -s reload

echo "==> Certificate renewal complete."
