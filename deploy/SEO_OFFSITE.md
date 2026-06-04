# SEO Off-Site Checklist — Codex Development Team

Complete these steps **immediately after** the site is live on your hosting. These actions drive indexing and leads faster than code changes alone.

## 1. Google Search Console (Day 1)

1. Go to [Google Search Console](https://search.google.com/search-console)
2. Add property: `https://codexdevteam.com`
3. Copy the verification meta tag content
4. Paste it in **Admin → SEO Settings → Google Site Verification**
5. Submit sitemap: `https://codexdevteam.com/sitemap.xml`
6. Request indexing for:
   - Homepage
   - `/blog`
   - Top 5 service pages (e.g. `/services/laravel-development`)

## 2. Bing Webmaster Tools (Day 1)

1. Go to [Bing Webmaster](https://www.bing.com/webmasters)
2. Import from Google Search Console OR add site manually
3. Submit `https://codexdevteam.com/sitemap.xml`

## 3. Google Business Profile (Day 1–2)

1. Create/claim profile: **Codex Development Team**
2. Category: Software Company / Web Designer
3. Address: Alexandria, Egypt
4. Phone: +96550671419
5. Website: https://codexdevteam.com
6. Add services (Web Development, Mobile Apps, ERP, Odoo)
7. Upload logo + cover photo
8. Ask first clients for **5-star reviews**

## 4. Cloudflare (Recommended)

1. Point DNS to Cloudflare
2. Enable **Proxied** (orange cloud) for `codexdevteam.com`
3. SSL: Full (strict)
4. Enable **Brotli**, **Auto Minify** (JS/CSS/HTML)
5. Optional: Cloudflare Turnstile keys in Admin → Site Settings → Integrations

## 5. Social & Directories (Week 1)

| Platform | Action |
|----------|--------|
| LinkedIn Company Page | Link website, post weekly |
| Clutch.co | Create company profile |
| GoodFirms | List services |
| Facebook Page | Link to website + WhatsApp |

## 6. Content Cadence (Ongoing)

- **2 blog posts/week** (EN + AR pairs) — topics in `PostSeeder` / Admin → Posts
- Internal links: every post links to 2+ `/services/{slug}` pages and `/#contact`
- Share new posts on LinkedIn within 24 hours of publishing

## 7. Optional — Immediate Leads While SEO Grows

- **Google Ads**: target "software development Egypt", "Odoo implementation", "mobile app development Alexandria"
- Budget: start $10–20/day, landing page = service page or homepage `#contact`

## KPIs to Track (GSC + GA4)

| Metric | Target Month 1 |
|--------|----------------|
| Indexed pages | 50+ |
| Impressions | 1,000+ |
| Contact + WhatsApp leads | 5–15 |
| Avg. position (long-tail) | Top 20 |

---

**Note:** Backups are managed via your hosting provider — not in this codebase.
