#!/bin/bash
set -euo pipefail

cd /app

if [ ! -f .env.local ]; then
  if [ -f .env.docker ]; then
    cp .env.docker .env.local
  else
    cp .env.local.example .env.local
  fi
fi

echo "[frontend] Installing npm dependencies..."
npm install

echo "[frontend] Waiting for backend API..."
attempts=0
max_attempts=120
until curl -sf "${INTERNAL_API_URL:-http://backend:8000/api}/site-settings" >/dev/null 2>&1; do
  attempts=$((attempts + 1))
  if [ "$attempts" -ge "$max_attempts" ]; then
    echo "[frontend] Backend not ready after ${max_attempts} attempts. Starting anyway..."
    break
  fi
  sleep 3
done

echo "[frontend] Backend is ready. Starting Next.js on http://0.0.0.0:3000"
exec npm run dev -- --hostname 0.0.0.0 --port 3000
