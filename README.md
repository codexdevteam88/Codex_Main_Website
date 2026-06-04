# Codex Development Team — CMS Landing Page

Modern company website with **Laravel + Filament** CMS and **Next.js** frontend.

### Features

- **Contact inbox** — form submissions stored in admin; email notifications via queue
- **Cloudflare Turnstile** — bot protection on contact (configure `TURNSTILE_*` keys)
- **Blog** — content managed in Filament
- **Legal pages** — privacy, terms, and related static pages
- **Case studies** — portfolio / project showcases
- **CI** — GitHub Actions on `main` (PHPUnit + frontend lint/build)

Database backups are handled via your hosting provider (not bundled in this repo).

---

## Quick Start with Docker (Recommended)

Each service runs in its own container — no local PHP/Node/MySQL installation required.

### Prerequisites

1. Install [Docker Desktop](https://www.docker.com/products/docker-desktop/) for Windows
2. Enable WSL 2 backend (recommended on Windows)
3. Start Docker Desktop and wait until it is running

### One-Command Start

**Windows (PowerShell):**
```powershell
cd d:\CodexDevTeam_website
.\scripts\docker-up.ps1
```

**Linux / macOS:**
```bash
cd CodexDevTeam_website
chmod +x scripts/docker-up.sh
./scripts/docker-up.sh
```

**Or manually:**
```bash
cp .env.docker.example .env
docker compose up --build -d
docker compose logs -f
```

> First build takes **3–5 minutes** (Composer + npm install inside containers).

### URLs After Startup

| Service | URL |
|---------|-----|
| **Website** | http://localhost:3000 |
| **API** | http://localhost:8000/api |
| **Admin Panel** | http://localhost:8000/admin |
| **Mailpit (test emails)** | http://localhost:8025 |

**Admin login:** `admin@codexdevteam.com` / `password`

### Docker Containers

| Container | Image | Purpose |
|-----------|-------|---------|
| `codex-mysql` | mysql:8.4 | Database |
| `codex-redis` | redis:7-alpine | Cache, sessions, queues |
| `codex-mailpit` | axllent/mailpit | Dev email capture |
| `codex-backend` | Custom PHP 8.3 | Laravel API + Filament |
| `codex-queue` | Same as backend | `queue:work` (contact mail, jobs) |
| `codex-frontend` | Custom Node 20 | Next.js dev server |
| `codex-nginx` | nginx:1.27 | Optional reverse proxy |

### Optional: Nginx Gateway (single port)

Routes everything through port **8080**:

```bash
docker compose --profile gateway up --build -d
```

Then update `.env`:
```env
APP_URL=http://localhost:8080
FRONTEND_URL=http://localhost:8080
NEXT_PUBLIC_API_URL=http://localhost:8080/api
NEXT_PUBLIC_SITE_URL=http://localhost:8080
```

Restart containers: `docker compose --profile gateway up -d`

| Service | URL |
|---------|-----|
| Website + API + Admin | http://localhost:8080 |

### Useful Docker Commands

```bash
# View logs
docker compose logs -f

# View backend logs only
docker compose logs -f backend

# Restart a service
docker compose restart frontend

# Stop all containers
docker compose down

# Stop and remove volumes (fresh database)
docker compose down -v

# Run artisan inside backend
docker compose exec backend php artisan migrate:fresh --seed

# Shell into backend
docker compose exec backend bash

# Queue worker logs (contact notifications)
docker compose logs -f queue
```

### Queue worker (production)

Contact form emails are **queued** (`ShouldQueue`). You must run a worker or contact mail will not send:

```bash
# Docker Compose (dev or prod includes `queue` service)
docker compose up -d queue
# Production stack:
docker compose -f docker-compose.prod.yml --env-file .env.production up -d queue

# Bare metal / without queue container
php artisan queue:work redis --sleep=3 --tries=3
```

Ensure `QUEUE_CONNECTION=redis` (see `.env.production.example`).

---

## Continuous Integration

On push/PR to `main`, [`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs:

- **Backend:** `composer install`, PHPUnit (SQLite in-memory per `phpunit.xml`)
- **Frontend:** `npm ci`, `npm run lint`, `npm run build`

---

## Manual Setup (without Docker)

See sections below if you prefer running PHP and Node locally.

### Backend

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan storage:link
php artisan serve
```

### Frontend

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

---

## Project Structure

```
CodexDevTeam_website/
├── docker/                 # Dockerfiles, nginx, entrypoints
├── docker-compose.yml      # Multi-container dev stack
├── docker-compose.prod.yml # Production stack
├── deploy/                 # DigitalOcean deploy scripts & docs
├── backend/                # Laravel 11 + Filament 3
├── frontend/               # Next.js 15 + TypeScript
└── scripts/                # docker-up.ps1 / docker-up.sh (dev)
```

## Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 15, TypeScript, Tailwind CSS, Framer Motion |
| Backend | Laravel 11, Filament 3 |
| Database | MySQL 8.4 |
| Cache | Redis 7 |
| Email (dev) | Mailpit |

## API Endpoints

| Method | Endpoint |
|--------|----------|
| GET | `/api/site-settings` |
| GET | `/api/theme-settings` |
| GET | `/api/seo` |
| GET | `/api/sections` |
| GET | `/api/services` |
| GET | `/api/technologies` |
| GET | `/api/industries` |
| GET | `/api/projects` |
| GET | `/api/clients` |
| GET | `/api/process-steps` |
| GET | `/api/why-choose-us` |
| GET | `/api/marketing-services` |
| GET | `/api/faqs` |
| GET | `/api/social-links` |
| POST | `/api/contact` |

## Brand Colors

| Name | Hex |
|------|-----|
| Primary Teal | `#43C1B6` |
| Dark Navy | `#123A5A` |
| Deep Navy | `#071827` |
| Cream | `#F8F3E7` |

## Production Deployment (DigitalOcean)

For Ubuntu server deployment with Docker (PHP-FPM, Nginx, MySQL, Redis, SSL):

- **Guide:** [deploy/DIGITALOCEAN.md](deploy/DIGITALOCEAN.md)
- **Staging:** [deploy/STAGING.md](deploy/STAGING.md)
- **Security checklist:** [deploy/SECURITY.md](deploy/SECURITY.md)
- **Quick start on server:**
  ```bash
  cp .env.production.example .env.production
  # edit secrets, then:
  sudo bash deploy/setup-server.sh
  bash deploy/deploy.sh
  ```

---

## License

Proprietary — Codex Development Team / Codex Software Solutions
