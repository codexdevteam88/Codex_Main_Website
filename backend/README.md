# Codex Development Team CMS - Backend

Laravel 11 API backend with Filament 3 admin panel for [codexdevteam.com](https://codexdevteam.com).

## Requirements

- PHP 8.2+
- Composer 2.x
- MySQL 8.0+ (or MariaDB 10.6+)
- Node.js 18+ (optional, for asset building)

## Quick Start

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan db:seed
php artisan storage:link
php artisan serve
```

Admin panel: `http://localhost:8000/admin`

Default admin credentials:
- Email: `admin@codexdevteam.com`
- Password: `password`

**Change the admin password immediately in production.**

## Two-Factor Authentication (Admin)

Admin users can enable 2FA from the Filament user menu after installing dependencies:

```bash
composer require backstage/filament-2fa laravel/fortify
php artisan fortify:install
php artisan migrate
php artisan filament-2fa:install
php artisan migrate
```

Ensure `QUEUE_CONNECTION` is not `sync` if you use email-based 2FA codes (database queue is configured by default).

The `backstage/filament-2fa` plugin supports authenticator app and email OTP. Configure methods in `config/filament-2fa.php` after publish.

## Contact Notifications

Contact form submissions are queued via `SendContactNotificationJob` (email + optional Slack). Set `slack_webhook_url` in **Site Settings → Integrations** or `SLACK_WEBHOOK_URL` in `.env`.

Run the queue worker in production:

```bash
php artisan queue:work
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/site-settings` | Site configuration |
| GET | `/api/theme-settings` | Brand colors & fonts |
| GET | `/api/seo` | SEO meta data |
| GET | `/api/sections` | Page sections |
| GET | `/api/services` | Services (35) |
| GET | `/api/technologies` | Technologies (25) |
| GET | `/api/industries` | Industries (12) |
| GET | `/api/projects` | Portfolio projects |
| GET | `/api/clients` | Client logos |
| GET | `/api/process-steps` | Process steps (7) |
| GET | `/api/why-choose-us` | Why choose us (8) |
| GET | `/api/marketing-services` | Marketing services (12) |
| GET | `/api/faqs` | FAQs (8) |
| GET | `/api/social-links` | Social media links |
| POST | `/api/contact` | Contact form (rate limited: 5/min) |

## Environment Variables

| Variable | Description |
|----------|-------------|
| `FRONTEND_URL` | Frontend origin for CORS |
| `CONTACT_MAIL_TO` | Contact form recipient (default: sales@codexdevteam.com) |
| `DB_*` | Database connection |
| `MAIL_*` | SMTP configuration |

## Brand Colors

- Primary Teal: `#43C1B6`
- Dark Navy: `#123A5A`
- Deep Navy: `#071827`
- Cream: `#F8F3E7`

## License

Proprietary - Codex Development Team
