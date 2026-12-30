import { INITIAL_REVIEWS } from './data.js';

const REDIS_URL = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || '';
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || '';

const hasRedis = Boolean(REDIS_URL && REDIS_TOKEN);

// Safe in-memory fallback (persists per warm serverless instance, clearly reported via storageMode)
const mem = globalThis.__zuzukiStore || {
  orders: new Map(),
  bookings: new Map(),
  reviews: [...INITIAL_REVIEWS]
};
globalThis.__zuzukiStore = mem;

async function redisCmd(command, ...args) {
  const url = `${REDIS_URL.replace(/\/$/, '')}/${command}/${args.map((a) => encodeURIComponent(String(a))).join('/')}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${REDIS_TOKEN}` }
  });
  if (!res.ok) throw new Error(`Storage error (${res.status})`);
  const body = await res.json();
  return body.result;
}

export function getStorageMode() {
  return hasRedis ? 'persistent-redis' : 'memory-demo';
}

export async function saveOrder(order) {
  if (hasRedis) {
    await redisCmd('SET', `order:${order.ref}`, JSON.stringify(order), 'EX', 60 * 60 * 24 * 30);
    return { persisted: true, mode: 'persistent-redis' };
  }
  mem.orders.set(order.ref, order);
  return { persisted: false, mode: 'memory-demo' };
}

export async function getOrder(ref) {
  if (hasRedis) {
    const raw = await redisCmd('GET', `order:${ref}`);
    return raw ? JSON.parse(raw) : null;
  }
  return mem.orders.get(ref) || null;
}

export async function saveBooking(booking) {
  if (hasRedis) {
    await redisCmd('SET', `booking:${booking.ref}`, JSON.stringify(booking), 'EX', 60 * 60 * 24 * 60);
    return { persisted: true, mode: 'persistent-redis' };
  }
  mem.bookings.set(booking.ref, booking);
  return { persisted: false, mode: 'memory-demo' };
}

export async function getBooking(ref) {
  if (hasRedis) {
    const raw = await redisCmd('GET', `booking:${ref}`);
    return raw ? JSON.parse(raw) : null;
  }
  return mem.bookings.get(ref) || null;
}

export async function listReviews() {
  if (hasRedis) {
    const raw = await redisCmd('GET', 'reviews:list');
    if (raw) return JSON.parse(raw);
    return [...INITIAL_REVIEWS];
  }
  return [...mem.reviews];
}

export async function addReview(review) {
  const current = await listReviews();
  const next = [review, ...current].slice(0, 50);
  if (hasRedis) {
    await redisCmd('SET', 'reviews:list', JSON.stringify(next));
    return { persisted: true, mode: 'persistent-redis', reviews: next };
  }
  mem.reviews = next;
  return { persisted: false, mode: 'memory-demo', reviews: next };
}
