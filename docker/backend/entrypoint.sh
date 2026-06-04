#!/bin/bash
set -euo pipefail

cd /var/www/html

# Use Docker env file when .env is missing
if [ ! -f .env ]; then
  if [ -f .env.docker ]; then
    cp .env.docker .env
  else
    cp .env.example .env
  fi
fi

echo "[backend] Installing Composer dependencies..."
composer install --no-interaction --prefer-dist --optimize-autoloader

echo "[backend] Waiting for MySQL..."
until php -r "
  try {
    new PDO(
      'mysql:host=' . getenv('DB_HOST') . ';port=' . getenv('DB_PORT') . ';dbname=' . getenv('DB_DATABASE'),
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

if ! grep -q '^APP_KEY=base64:' .env 2>/dev/null; then
  php artisan key:generate --force --no-interaction
fi

php artisan migrate --force --no-interaction
php artisan db:seed --force --no-interaction
php artisan storage:link --force --no-interaction 2>/dev/null || true
php artisan config:clear --no-interaction
php artisan route:clear --no-interaction
php artisan view:clear --no-interaction

echo "[backend] Starting Laravel on http://0.0.0.0:8000"
exec php artisan serve --host=0.0.0.0 --port=8000
