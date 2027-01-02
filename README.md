# Zuzuki Cafe v2

Polished neighbourhood cafe web app with an editorial neo-brutalist design, smooth 60fps animations, bilingual **English / हिंदी** support, dark mode, customizable cart with GST receipts, and **Vercel Serverless Functions** backend.

## What's Inside

| Path | Purpose |
|---|---|
| `index.html` | Lean semantic HTML (~20 KB, down from 2.23 MB!), SEO/OpenGraph tags, JSON-LD schema |
| `styles.css` | Full design system (light/dark tokens, glass sticky nav, bento grid, responsive layout, animations) |
| `app.js` | Frontend app: live API sync, persistent `localStorage` cart, customization modal, lightbox, reviews, tracking |
| `config.js` | Single-file client branding & demo contact details |
| `assets/images/` | 26 unique, deduplicated cafe & food JPEGs (cached immutably on Vercel) |
| `api/health.js` | `GET /api/health` — live IST open/closed clock & storage status |
| `api/menu.js` | `GET /api/menu` — authoritative menu catalog with filtering (`?category=`, `?veg=`, `?q=`) |
| `api/orders.js` | `POST /api/orders` & `GET /api/orders?ref=ZZK-...` — server-side price/coupon/GST calculation + receipt ref |
| `api/bookings.js` | `POST /api/bookings` & `GET /api/bookings?ref=TBL-...` — validated table reservation + ref |
| `api/reviews.js` | `GET /api/reviews` & `POST /api/reviews` — guest reviews with live rating summary |
| `dev-server.mjs` | Zero-dependency local server serving both static files and `/api/*` |
| `vercel.json` | Security headers (CSP with `connect-src 'self'`), immutable asset caching, no-store API headers |

## Run Locally

```bash
node dev-server.mjs
```

Open `http://127.0.0.1:4173`.

## Customize for Production

1. Update sample contact details (`wa`, `phone`, `email`, `address`, `handle`) in `config.js`.
2. Set matching environment variables on Vercel (optional — defaults work immediately):
   - `ZUZUKI_WA_NUMBER`
   - `ZUZUKI_PHONE`
   - `ZUZUKI_EMAIL`
   - `ZUZUKI_ADDRESS`
   - `ZUZUKI_OPEN_HOUR` / `ZUZUKI_CLOSE_HOUR`
3. **Optional persistent database**: Connect Upstash Redis (or Vercel KV) by setting `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`. Without them, the API transparently runs in `memory-demo` mode.

## Promo Codes (Built-in Demo)

- `BREW10` — 10% off orders above ₹200
- `FIRSTCUP` — ₹50 off orders above ₹150
