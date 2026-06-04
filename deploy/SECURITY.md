# Codex CMS — Production Security Checklist

Use this checklist before and after every production deployment.

---

## Authentication & Application

- [ ] Change default Filament admin password (`admin@codexdevteam.com` / `password` after seed)
- [ ] Use strong unique passwords for all admin users
- [ ] `APP_ENV=production` in `.env.production`
- [ ] `APP_DEBUG=false` in `.env.production`
- [ ] `APP_KEY` is set and never committed to git
- [ ] Review Filament user list; remove test accounts

---

## Network & Infrastructure

- [ ] UFW allows only **22**, **80**, **443** (SSH, HTTP, HTTPS)
- [ ] MySQL and Redis are **not** published to the host (no `ports:` on internal services)
- [ ] SSH key authentication enabled; disable password login if possible
- [ ] Optional: `fail2ban` installed via `setup-server.sh`
- [ ] HTTPS enabled with valid Let's Encrypt certificates
- [ ] HTTP redirects to HTTPS after SSL setup
- [ ] `Strict-Transport-Security` header active (see `ssl.conf.example`)

---

## Secrets & Configuration

- [ ] `.env.production` exists only on the server (never in git)
- [ ] `MYSQL_ROOT_PASSWORD` and `MYSQL_PASSWORD` are strong random values
- [ ] SMTP credentials stored securely; rotate if exposed
- [ ] No Mailpit or development mail services in production compose
- [ ] `FRONTEND_URL` matches production domain(s) for CORS

---

## File Permissions & Storage

- [ ] `storage/` and `bootstrap/cache/` writable by `www-data` inside backend container
- [ ] `backend_storage` Docker volume mounted for `storage/app/public` uploads
- [ ] Public disk uploads not world-writable on the host
- [ ] Regular database backups via `deploy/backup-db.sh` stored off-server

---

## Docker & Updates

- [ ] Base images pinned to stable tags (`mysql:8.4`, `nginx:1.27-alpine`, etc.)
- [ ] Rebuild images after security patches: `bash deploy/deploy.sh`
- [ ] Review `docker compose ... ps` for unexpected containers
- [ ] Limit who has SSH and Docker access on the droplet

---

## Headers & Proxy

- [ ] Edge Nginx sets `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`
- [ ] Laravel trusts proxies (`trustProxies` configured in `bootstrap/app.php`)
- [ ] `APP_URL` uses `https://` scheme

---

## Monitoring & Incident Response

- [ ] Log aggregation or periodic log review configured
- [ ] Uptime monitoring on `https://codexdevteam.com`
- [ ] Backup restore procedure tested at least once
- [ ] Contact form email delivery verified with real SMTP

---

## Post-Deploy Verification

```bash
curl -I https://codexdevteam.com
curl -I https://codexdevteam.com/api/site-settings
curl -I https://codexdevteam.com/up
```

Confirm responses do not expose stack traces or debug output.
