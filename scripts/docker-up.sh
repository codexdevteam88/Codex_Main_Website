#!/usr/bin/env bash
# Start Codex CMS Docker development stack
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

if [ ! -f .env ]; then
  echo "Creating .env from .env.docker.example"
  cp .env.docker.example .env
fi

echo "Building and starting containers..."
docker compose up --build -d

echo ""
echo "Waiting for services to become healthy (first run may take 3-5 minutes)..."
sleep 5

docker compose ps

echo ""
echo "============================================"
echo " Codex CMS is starting"
echo "============================================"
echo " Website:    http://localhost:3000"
echo " API:        http://localhost:8000/api"
echo " Admin:      http://localhost:8000/admin"
echo " Mailpit:    http://localhost:8025"
echo ""
echo " Admin login: admin@codexdevteam.com / password"
echo ""
echo " Logs: docker compose logs -f"
echo " Stop: docker compose down"
echo "============================================"
