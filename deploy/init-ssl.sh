#!/usr/bin/env bash
# Codex CMS — initialize Let's Encrypt SSL with Certbot (Docker)
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
cd "${PROJECT_ROOT}"

COMPOSE_FILE="docker-compose.prod.yml"
ENV_FILE=".env.production"

if [ ! -f "${ENV_FILE}" ]; then
  echo "Missing ${ENV_FILE}"
  exit 1
fi

set -a
# shellcheck disable=SC1090
source "${ENV_FILE}"
set +a

EMAIL="${CERTBOT_EMAIL:-admin@codexdevteam.com}"
DOMAIN="${CERTBOT_DOMAIN:-codexdevteam.com}"
DOMAIN_ALT="${CERTBOT_DOMAIN_ALT:-www.codexdevteam.com}"

echo "==> Ensuring stack is running (HTTP on port 80)..."
docker compose -f "${COMPOSE_FILE}" --env-file "${ENV_FILE}" up -d nginx

echo "==> Requesting certificate for ${DOMAIN} and ${DOMAIN_ALT}..."
docker compose -f "${COMPOSE_FILE}" --env-file "${ENV_FILE}" --profile certbot run --rm certbot \
  certonly --webroot \
  --webroot-path=/var/www/certbot \
  --email "${EMAIL}" \
  --agree-tos \
  --no-eff-email \
  -d "${DOMAIN}" \
  -d "${DOMAIN_ALT}"

SSL_CONF="${PROJECT_ROOT}/docker/nginx/ssl.conf"
SSL_EXAMPLE="${PROJECT_ROOT}/docker/nginx/ssl.conf.example"

if [ ! -f "${SSL_CONF}" ]; then
  echo "==> Creating ssl.conf from example..."
  cp "${SSL_EXAMPLE}" "${SSL_CONF}"
fi

PROD_CONF="${PROJECT_ROOT}/docker/nginx/production.conf"
if ! grep -q 'conf.d/ssl.conf' "${PROD_CONF}"; then
  echo "==> Enable HTTPS in production.conf manually:"
  echo "    1. Uncomment: include /etc/nginx/conf.d/ssl.conf;"
  echo "    2. Uncomment HTTP -> HTTPS redirect block"
  echo "    3. Comment out the temporary HTTP proxy include"
fi

echo "==> Add ssl.conf volume to docker-compose.prod.yml nginx service:"
echo "    - ./docker/nginx/ssl.conf:/etc/nginx/conf.d/ssl.conf:ro"
echo "    Then: docker compose -f ${COMPOSE_FILE} --env-file ${ENV_FILE} up -d nginx"
echo "==> Start certbot renewal: docker compose -f ${COMPOSE_FILE} --profile certbot up -d certbot"

echo "==> SSL certificate obtained. Complete nginx HTTPS configuration and reload."
