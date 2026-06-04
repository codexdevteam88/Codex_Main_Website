#!/usr/bin/env bash
# Codex CMS — production deploy / redeploy script
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
cd "${PROJECT_ROOT}"

COMPOSE_FILE="docker-compose.prod.yml"
ENV_FILE=".env.production"

if [ ! -f "${ENV_FILE}" ]; then
  echo "Missing ${ENV_FILE}. Copy from .env.production.example and configure secrets."
  exit 1
fi

set -a
# shellcheck disable=SC1090
source "${ENV_FILE}"
set +a

echo "==> Pulling latest code..."
if git rev-parse --git-dir >/dev/null 2>&1; then
  git pull --ff-only
fi

echo "==> Building and starting production stack..."
docker compose -f "${COMPOSE_FILE}" --env-file "${ENV_FILE}" build --pull
docker compose -f "${COMPOSE_FILE}" --env-file "${ENV_FILE}" up -d --remove-orphans

echo "==> Waiting for backend health..."
attempts=0
max_attempts=60
until docker compose -f "${COMPOSE_FILE}" --env-file "${ENV_FILE}" exec -T backend curl -sf http://127.0.0.1:8080/up >/dev/null 2>&1; do
  attempts=$((attempts + 1))
  if [ "${attempts}" -ge "${max_attempts}" ]; then
    echo "Backend did not become healthy in time."
    docker compose -f "${COMPOSE_FILE}" --env-file "${ENV_FILE}" logs backend --tail=80
    exit 1
  fi
  sleep 3
done

echo "==> Running database migrations..."
docker compose -f "${COMPOSE_FILE}" --env-file "${ENV_FILE}" exec -T backend \
  php artisan migrate --force --no-interaction

echo "==> Refreshing Laravel caches..."
docker compose -f "${COMPOSE_FILE}" --env-file "${ENV_FILE}" exec -T backend \
  php artisan config:cache --no-interaction
docker compose -f "${COMPOSE_FILE}" --env-file "${ENV_FILE}" exec -T backend \
  php artisan route:cache --no-interaction
docker compose -f "${COMPOSE_FILE}" --env-file "${ENV_FILE}" exec -T backend \
  php artisan view:cache --no-interaction

echo "==> Deployment status:"
docker compose -f "${COMPOSE_FILE}" --env-file "${ENV_FILE}" ps

echo "==> Deploy complete."
echo "Site: ${APP_URL:-https://codexdevteam.com}"
echo "Admin: ${APP_URL:-https://codexdevteam.com}/admin"
