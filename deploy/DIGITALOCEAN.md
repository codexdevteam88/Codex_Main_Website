# Codex CMS — DigitalOcean Production Deployment Guide

Deploy the full Codex CMS stack (Laravel + Filament + Next.js) on a single Ubuntu droplet using Docker Compose.

**Domain:** `codexdevteam.com`  
**Recommended droplet:** 4 GB RAM / 2 vCPU (minimum 2 GB RAM with swap)

---

## 1. Create a DigitalOcean Droplet

1. Log in to [DigitalOcean](https://cloud.digitalocean.com/).
2. **Create → Droplets**
3. Image: **Ubuntu 24.04 LTS** (22.04 LTS is also supported)
4. Plan: **Basic** — at least **2 GB RAM** (4 GB recommended for builds)
5. Region: closest to your audience
6. Authentication: **SSH keys** (recommended) or password
7. Hostname: e.g. `codex-cms-prod`
8. Create droplet and note the **public IP**

---

## 2. Point DNS to the Droplet

At your DNS provider (DigitalOcean Networking, Cloudflare, etc.):

| Type | Name | Value        | TTL  |
|------|------|--------------|------|
| A    | @    | DROPLET_IP   | 300  |
| A    | www  | DROPLET_IP   | 300  |

Wait for propagation (`dig codexdevteam.com`).

---

## 3. SSH and Clone the Repository

```bash
ssh root@DROPLET_IP

mkdir -p /var/www
cd /var/www
git clone https://github.com/YOUR_ORG/CodexDevTeam_website.git codex
cd codex
```

Use your actual repository URL and branch.

---

## 4. Configure Production Environment

```bash
cp .env.production.example .env.production
nano .env.production
```

**Required changes:**

- `APP_KEY` — generate: `openssl rand -base64 32` or run once locally `php artisan key:generate --show`
- `MYSQL_ROOT_PASSWORD`, `MYSQL_PASSWORD` — strong unique passwords
- `APP_URL`, `FRONTEND_URL`, `NEXT_PUBLIC_*` — `https://codexdevteam.com`
- `MAIL_*` — real SMTP credentials (SendGrid, Mailgun, Amazon SES, etc.)
- `CERTBOT_EMAIL` — valid email for Let's Encrypt

---

## 5. Server Setup (Docker, Firewall)

```bash
chmod +x deploy/*.sh
sudo bash deploy/setup-server.sh
```

Log out and back in if your user was added to the `docker` group.

---

## 6. First Deploy

```bash
cd /var/www/codex
bash deploy/deploy.sh
```

First build may take **10–15 minutes** on a 2 GB droplet.

**Seed database (first time only):**

```bash
docker compose -f docker-compose.prod.yml --env-file .env.production exec backend \
  php artisan db:seed --force
```

**Change the default admin password immediately** (see [SECURITY.md](./SECURITY.md)).

---

## 7. Enable HTTPS (Let's Encrypt)

Ensure DNS points to the server and port **80** is open.

```bash
bash deploy/init-ssl.sh
```

Then enable HTTPS in Nginx:

1. Copy SSL config:
   ```bash
   cp docker/nginx/ssl.conf.example docker/nginx/ssl.conf
   ```

2. Edit `docker/nginx/production.conf`:
   - Uncomment `include /etc/nginx/conf.d/ssl.conf;`
   - Uncomment the HTTP → HTTPS `return 301` block
   - Comment out the temporary `include /etc/nginx/snippets/codex-proxy.conf;` under port 80 (keep ACME challenge location)

3. Add to `docker-compose.prod.yml` under `nginx` volumes:
   ```yaml
   - ./docker/nginx/ssl.conf:/etc/nginx/conf.d/ssl.conf:ro
   ```

4. Reload:
   ```bash
   docker compose -f docker-compose.prod.yml --env-file .env.production up -d nginx
   ```

**Auto-renewal (cron on host):**

```bash
sudo crontab -e
```

Add:

```
0 3 * * * cd /var/www/codex && bash deploy/renew-ssl.sh >> /var/log/codex-ssl-renew.log 2>&1
```

---

## 8. Filament Admin Access

| Item   | Value                                      |
|--------|--------------------------------------------|
| URL    | https://codexdevteam.com/admin             |
| Default (after seed) | `admin@codexdevteam.com` / `password` |

Change password and enable 2FA if available. Restrict `/admin` by IP in Nginx if needed.

---

## 9. Updating / Redeploying

```bash
cd /var/www/codex
bash deploy/deploy.sh
```

This pulls code, rebuilds images, restarts containers, runs migrations, and refreshes Laravel caches.

**Frontend env changes** (`NEXT_PUBLIC_*`) require a rebuild:

```bash
docker compose -f docker-compose.prod.yml --env-file .env.production build frontend --no-cache
docker compose -f docker-compose.prod.yml --env-file .env.production up -d frontend
```

---

## 10. Backups, Monitoring, Logs

### Database backup

```bash
bash deploy/backup-db.sh
```

Backups are stored in `./backups/` (gzip SQL dumps). Copy off-server regularly (DigitalOcean Spaces, S3, etc.).

### Logs

```bash
docker compose -f docker-compose.prod.yml --env-file .env.production logs -f
docker compose -f docker-compose.prod.yml --env-file .env.production logs -f backend
docker compose -f docker-compose.prod.yml --env-file .env.production logs -f nginx
```

Laravel logs: `docker compose ... exec backend tail -f storage/logs/laravel.log`

### Health

- Laravel: `https://codexdevteam.com/up`
- Containers: `docker compose ... ps`

### Monitoring (optional)

- DigitalOcean monitoring agent
- UptimeRobot / Better Stack for HTTPS checks
- Sentry or similar for application errors

---

## 11. Droplet Sizing

| Traffic / usage      | RAM   | Notes                          |
|----------------------|-------|--------------------------------|
| Low / staging        | 2 GB  | Enable swap in setup-server.sh |
| Production (default) | 4 GB  | Recommended                    |
| High traffic         | 8 GB+ | Consider managed DB + CDN      |

---

## 12. Managed MySQL vs Container MySQL

| Approach              | Pros                                      | Cons                                      |
|-----------------------|-------------------------------------------|-------------------------------------------|
| **Container MySQL** (default) | Simple, one compose file, lower cost | You manage backups, upgrades, tuning      |
| **DigitalOcean Managed MySQL** | Automated backups, HA options, patching | Extra cost; update `DB_HOST` to managed endpoint, remove `mysql` service from compose |

For managed MySQL:

1. Create a Managed Database in DigitalOcean.
2. Set `DB_HOST` to the managed hostname in `.env.production`.
3. Remove or disable the `mysql` service in `docker-compose.prod.yml`.
4. Remove `depends_on: mysql` or point healthchecks to external DB.
5. Allow droplet IP in managed DB trusted sources.

---

## Quick Reference

| Task              | Command                    |
|-------------------|----------------------------|
| Start stack       | `bash deploy/docker-up.prod.sh` |
| Full deploy       | `bash deploy/deploy.sh`    |
| DB backup         | `bash deploy/backup-db.sh` |
| SSL init          | `bash deploy/init-ssl.sh`  |
| SSL renew         | `bash deploy/renew-ssl.sh` |

---

## Troubleshooting

**502 Bad Gateway:** Backend not healthy — `docker compose ... logs backend`

**Mixed content / CORS:** Verify `FRONTEND_URL` and `APP_URL` use `https://`

**Upload failures:** `client_max_body_size 64M` is set on edge and backend Nginx

**Permission errors on uploads:**  
`docker compose ... exec backend chown -R www-data:www-data storage bootstrap/cache`

---

See also: [SECURITY.md](./SECURITY.md)
