import { CAFE } from './_lib/data.js';
import { checkRateLimit, cleanText, getCafeClock, json, makeRef, readJsonBody, waUrl } from './_lib/http.js';
import { getBooking, saveBooking } from './_lib/store.js';

export async function GET(request) {
  const url = new URL(request.url);
  const ref = cleanText(url.searchParams.get('ref'), 16).toUpperCase();
  if (!/^TBL-[A-Z0-9]{5}$/.test(ref)) {
    return json({ ok: false, error: 'Provide a valid booking reference (e.g. TBL-AB12C).' }, 400);
  }
  const booking = await getBooking(ref);
  if (!booking) {
    return json({ ok: false, error: 'Booking reference not found.' }, 404);
  }
  return json({ ok: true, booking });
}

export async function POST(request) {
  if (!checkRateLimit(request, 'bookings', 10, 60_000)) {
    return json({ ok: false, error: 'Too many requests. Please wait a minute and try again.' }, 429);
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

  const name = cleanText(body.name, 60);
  const phone = cleanText(body.phone, 20);
  const date = cleanText(body.date, 12);
  const time = cleanText(body.time, 8);
  const guests = Number.parseInt(body.guests, 10);
  const seating = ['indoor', 'window', 'outdoor'].includes(body.seating) ? body.seating : 'indoor';
  const note = cleanText(body.note, 220);

  if (!name || name.length < 2) {
    return json({ ok: false, error: 'Please enter your name (at least 2 characters).' }, 400);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return json({ ok: false, error: 'Please choose a valid date.' }, 400);
  }
  const clock = getCafeClock();
  if (date < clock.date) {
    return json({ ok: false, error: 'Please choose today or a future date.' }, 400);
  }
  if (!/^\d{2}:\d{2}$/.test(time)) {
    return json({ ok: false, error: 'Please choose a valid time.' }, 400);
  }
  const [hh, mm] = time.split(':').map(Number);
  const timeDec = hh + mm / 60;
  if (timeDec < CAFE.openHour || timeDec > CAFE.closeHour - 0.5) {
    return json(
      {
        ok: false,
        error: `Please pick a time between ${CAFE.openHour}:00 and ${CAFE.closeHour - 1}:30.`
      },
      400
    );
  }
  if (!Number.isFinite(guests) || guests < 1 || guests > 50) {
    return json({ ok: false, error: 'Guests must be between 1 and 50.' }, 400);
  }
  if (phone && !/^[+\d][\d\s-]{6,17}$/.test(phone)) {
    return json({ ok: false, error: 'Please enter a valid phone number.' }, 400);
  }

  const ref = makeRef('TBL');
  const waMsg = [
    `Hi ${CAFE.name}! Table request ${ref}`,
    `Name: ${name}`,
    `Guests: ${guests} (${seating} seating)`,
    `When: ${date} at ${time}`,
    phone ? `Phone: ${phone}` : null,
    note ? `Note: ${note}` : null
  ]
    .filter(Boolean)
    .join('\n');

  const booking = {
    ref,
    status: 'requested',
    name,
    phone: phone || null,
    date,
    time,
    guests,
    seating,
    note: note || null,
    whatsappUrl: CAFE.wa ? waUrl(waMsg) : null,
    createdAt: new Date().toISOString()
  };

  const saved = await saveBooking(booking);
  return json({ ok: true, booking, storage: saved }, 201);
}
