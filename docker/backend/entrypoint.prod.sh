#!/bin/bash
# Production entrypoint: wait for MySQL, optional migrations, Laravel caches, start PHP-FPM + Nginx.
set -euo pipefail

cd /var/www/html

RUN_MIGRATIONS="${RUN_MIGRATIONS:-false}"
SKIP_CACHE="${SKIP_CACHE:-false}"

echo "[backend] Waiting for MySQL at ${DB_HOST:-mysql}:${DB_PORT:-3306}..."
until php -r "
  try {
    new PDO(
      'mysql:host=' . getenv('DB_HOST') . ';port=' . (getenv('DB_PORT') ?: '3306') . ';dbname=' . getenv('DB_DATABASE'),
      getenv('DB_USERNAME'),
      getenv('DB_PASSWORD')
    );
    exit(0);
  } catch (Throwable \$e) {
    exit(1);
  }
" 2>/dev/null; do
  sleep 2
done
echo "[backend] MySQL is ready."

if [ ! -f .env ] && [ -n "${APP_KEY:-}" ]; then
  echo "[backend] No .env file; using environment variables from Docker."
fi

if [ -z "${APP_KEY:-}" ] && ! grep -q '^APP_KEY=base64:' .env 2>/dev/null; then
  php artisan key:generate --force --no-interaction
fi

echo "[backend] Ensuring storage permissions..."
chown -R www-data:www-data storage bootstrap/cache 2>/dev/null || true
chmod -R ug+rwx storage bootstrap/cache 2>/dev/null || true

php artisan package:discover --ansi --no-interaction 2>/dev/null || true
php artisan filament:assets --no-interaction 2>/dev/null || true
php artisan storage:link --force --no-interaction 2>/dev/null || true

if [ "${RUN_MIGRATIONS}" = "true" ]; then
  echo "[backend] Running database migrations..."
  php artisan migrate --force --no-interaction
fi

if [ "${SKIP_CACHE}" != "true" ]; then
  echo "[backend] Building Laravel caches..."
  php artisan config:clear --no-interaction
  php artisan route:clear --no-interaction
  php artisan view:clear --no-interaction
  php artisan config:cache --no-interaction
  php artisan route:cache --no-interaction
  php artisan view:cache --no-interaction
fi

echo "[backend] Starting PHP-FPM..."
php-fpm -D

echo "[backend] Starting Nginx on port 8080..."
exec nginx -g 'daemon off;'
