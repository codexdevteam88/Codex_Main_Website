# Staging environment (staging.codexdevteam.com)

Conceptual setup for a pre-production environment. This document does not run deployment commands; use it as a checklist alongside production docs.

## Purpose

- Validate CMS content, contact form, and builds before production
- Test Turnstile, mail, and queue workers with non-production credentials
- Mirror production Docker topology at smaller scale

## Suggested topology

Same stack as production (`docker-compose.prod.yml`):

- `mysql`, `redis`, `backend`, `queue`, `frontend`, `nginx`
- Separate `.env.staging` (copy from `.env.production.example`) with staging URLs and secrets

## DNS and TLS

- Point `staging.codexdevteam.com` (A/AAAA) to the staging server IP
- Issue certificates for the staging hostname (same Certbot flow as production, with `CERTBOT_DOMAIN=staging.codexdevteam.com`)
- Restrict admin (`/admin`) via IP allowlist or HTTP basic auth at Nginx if desired

## Environment differences from production

| Variable | Staging guidance |
|----------|------------------|
| `APP_URL` / `NEXT_PUBLIC_SITE_URL` | `https://staging.codexdevteam.com` |
| `APP_DEBUG` | `false` (still avoid exposing errors publicly) |
| `TURNSTILE_*` | Use Cloudflare test keys or a separate Turnstile widget |
| `SENTRY_*` | Separate Sentry project/environment (`staging`) |
| `MAIL_*` | Staging SMTP or Mailpit; never production inbox |
| `RUN_MIGRATIONS` | `true` on first deploy only |

## Queue worker

Contact notifications are queued. Ensure the `queue` service is running (or `php artisan queue:work` on the host). Without it, contact emails stay in Redis until a worker processes them.

## CI and releases

- `main` branch CI (`.github/workflows/ci.yml`) runs backend tests and frontend lint/build
- Promote to staging by deploying the same image/tag tested in CI before production

## Data

Use a separate MySQL database and volume from production. Refresh from production only with an explicit, approved dump restore (handle backups via your hosting provider).
