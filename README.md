# Zuzuki Cafe

Clean, fast, accessible cafe website with a **Warm Print-Menu Editorial** design system, full **English / हिंदी** support, dark mode, customizable ordering, and **Vercel Serverless Functions**.

## Architecture

| Path | Purpose |
|---|---|
| `index.html` | Semantic HTML shell with uniform inline SVG sprite, zero inline styles, clean URLs (`/`, `/menu`, `/story`, `/gallery`, `/visit`) |
| `styles.css` | Editorial design tokens (`Fraunces` + `Work Sans` + `Noto Sans Devanagari`), WCAG AA+ contrast, 3 radii, flat paper surfaces |
| `app.js` | Focus-trapped dialogs, clean `pushState` routing, complete EN/HI strings, offline fallback catalog, single-source coupon loading |
| `config.js` | Single edit point for real cafe contact info (`demo: false` when live) |
| `api/` | Zero-dependency Node.js serverless endpoints (`/api/health`, `/api/menu`, `/api/orders`, `/api/bookings`, `/api/reviews`) |
| `vercel.json` | Strict CSP (`style-src 'self'` with no `'unsafe-inline'`), clean URL rewrites, immutable asset caching |
| `dev-server.mjs` | Zero-dependency local server serving static files, clean routes, and `/api/*` |

## Local Development

```bash
node dev-server.mjs
```

Open `http://127.0.0.1:4173`.

## Production Configuration

1. Fill in real details (`wa`, `phone`, `email`, `address`, `handle`, `instagramUrl`, `googleReviewUrl`) and set `demo: false` in `config.js`.
2. Add matching Vercel environment variables: `ZUZUKI_WA_NUMBER`, `ZUZUKI_PHONE`, `ZUZUKI_EMAIL`, `ZUZUKI_ADDRESS`, `ZUZUKI_OPEN_HOUR`, `ZUZUKI_CLOSE_HOUR`.
3. Optional persistent database: add `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` on Vercel to persist orders, bookings, and guest notes. Without them, the API transparently operates in `memory-demo` mode.

## Server-Backed Promo Codes

- `BREW10` — 10% off orders above ₹200
- `FIRSTCUP` — ₹50 off orders above ₹150
