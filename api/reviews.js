import { checkRateLimit, cleanText, json, makeRef, readJsonBody } from './_lib/http.js';
import { addReview, getStorageMode, listReviews } from './_lib/store.js';

function summarize(reviews) {
  const count = reviews.length;
  const average = count ? Math.round((reviews.reduce((s, r) => s + r.rating, 0) / count) * 10) / 10 : null;
  return { count, average };
}

export async function GET() {
  const reviews = await listReviews();
  return json({
    ok: true,
    ...summarize(reviews),
    storageMode: getStorageMode(),
    reviews
  });
}

export async function POST(request) {
  if (!checkRateLimit(request, 'reviews', 6, 60_000)) {
    return json({ ok: false, error: 'Please wait a moment before posting another review.' }, 429);
  }

  let body;
  try {
    body = await readJsonBody(request);
  } catch {
    return json({ ok: false, error: 'Invalid JSON request body.' }, 400);
  }

  if (body.website) {
    return json({ ok: false, error: 'Spam detected.' }, 400);
  }

  const name = cleanText(body.name, 40);
  const dish = cleanText(body.dish, 40);
  const comment = cleanText(body.comment, 260);
  const rating = Number.parseInt(body.rating, 10);

  if (!name || name.length < 2) {
    return json({ ok: false, error: 'Please enter your name.' }, 400);
  }
  if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
    return json({ ok: false, error: 'Rating must be between 1 and 5 stars.' }, 400);
  }
  if (!comment || comment.length < 8) {
    return json({ ok: false, error: 'Please share a short note (at least 8 characters).' }, 400);
  }

  const review = {
    id: makeRef('REV'),
    name,
    rating,
    dish: dish || 'Coffee & Bites',
    comment,
    createdAt: new Date().toISOString(),
    verified: false
  };

  const saved = await addReview(review);
  return json(
    {
      ok: true,
      review,
      ...summarize(saved.reviews),
      reviews: saved.reviews,
      storage: { persisted: saved.persisted, mode: saved.mode }
    },
    201
  );
}
