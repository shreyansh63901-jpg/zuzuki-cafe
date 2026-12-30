import { CAFE } from './data.js';

const rateBuckets = new Map();

export function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store, max-age=0',
      'X-Content-Type-Options': 'nosniff',
      ...extraHeaders
    }
  });
}

export function cleanText(value, maxLen = 200) {
  return String(value ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

export function clientIp(request) {
  const fwd = request.headers.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  return request.headers.get('x-real-ip') || 'local';
}

export function checkRateLimit(request, scope, limit = 12, windowMs = 60_000) {
  const key = `${scope}:${clientIp(request)}`;
  const now = Date.now();
  const prev = rateBuckets.get(key) || [];
  const fresh = prev.filter((t) => now - t < windowMs);
  if (fresh.length >= limit) {
    rateBuckets.set(key, fresh);
    return false;
  }
  fresh.push(now);
  rateBuckets.set(key, fresh);
  // Prevent unbounded growth on warm instances
  if (rateBuckets.size > 2000) {
    for (const [k, v] of rateBuckets) {
      if (!v.length || now - v[v.length - 1] > windowMs) rateBuckets.delete(k);
    }
  }
  return true;
}

export function makeRef(prefix) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 5; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return `${prefix}-${out}`;
}

export function waUrl(message) {
  const digits = String(CAFE.wa || '').replace(/\D/g, '');
  const safe = String(message || '').slice(0, 1800);
  return `https://wa.me/${digits}?text=${encodeURIComponent(safe)}`;
}

export function getCafeClock(now = new Date()) {
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone: CAFE.timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
  const parts = Object.fromEntries(fmt.formatToParts(now).map((p) => [p.type, p.value]));
  const hour = Number(parts.hour === '24' ? 0 : parts.hour);
  const minute = Number(parts.minute);
  const decimalHour = hour + minute / 60;
  const isOpen = decimalHour >= CAFE.openHour && decimalHour < CAFE.closeHour;
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    time: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
    hour,
    minute,
    isOpen,
    openHour: CAFE.openHour,
    closeHour: CAFE.closeHour,
    timezone: CAFE.timezone,
    iso: now.toISOString()
  };
}

export async function readJsonBody(request, maxBytes = 16_384) {
  const raw = await request.text();
  if (raw.length > maxBytes) {
    throw new Error('Request payload too large.');
  }
  if (!raw.trim()) return {};
  return JSON.parse(raw);
}
