import { ADDONS, CAFE, COUPONS, MENU_BY_ID } from './_lib/data.js';
import { checkRateLimit, cleanText, json, makeRef, readJsonBody, waUrl } from './_lib/http.js';
import { getOrder, saveOrder } from './_lib/store.js';

export async function GET(request) {
  const url = new URL(request.url);
  const ref = cleanText(url.searchParams.get('ref'), 16).toUpperCase();
  if (!/^ZZK-[A-Z0-9]{5}$/.test(ref)) {
    return json({ ok: false, error: 'Provide a valid order reference (e.g. ZZK-AB12C).' }, 400);
  }
  const order = await getOrder(ref);
  if (!order) {
    return json({ ok: false, error: 'Order reference not found.' }, 404);
  }
  return json({ ok: true, order });
}

export async function POST(request) {
  if (!checkRateLimit(request, 'orders', 15, 60_000)) {
    return json({ ok: false, error: 'Too many requests. Please wait a minute and try again.' }, 429);
  }

  let body;
  try {
    body = await readJsonBody(request);
  } catch {
    return json({ ok: false, error: 'Invalid JSON request body.' }, 400);
  }

  // Honeypot anti-bot field
  if (body.website) {
    return json({ ok: false, error: 'Spam detected.' }, 400);
  }

  const rawItems = Array.isArray(body.items) ? body.items : [];
  if (!rawItems.length || rawItems.length > 30) {
    return json({ ok: false, error: 'Order must contain between 1 and 30 line items.' }, 400);
  }

  const orderType = ['pickup', 'dine-in', 'delivery'].includes(body.orderType) ? body.orderType : 'pickup';
  const customerName = cleanText(body.customerName, 60);
  const phone = cleanText(body.phone, 20);
  const note = cleanText(body.note, 220);
  const tableNo = cleanText(body.tableNo, 12);
  const couponCode = cleanText(body.coupon, 20).toUpperCase();

  if (phone && !/^[+\d][\d\s-]{6,17}$/.test(phone)) {
    return json({ ok: false, error: 'Please enter a valid phone number.' }, 400);
  }

  // Authoritative server-side price & line calculation (never trusts client prices)
  const lines = [];
  let subtotal = 0;
  let maxPrep = 5;

  for (const raw of rawItems) {
    const item = MENU_BY_ID.get(cleanText(raw?.id, 60));
    if (!item) {
      return json({ ok: false, error: `Unknown menu item: ${cleanText(raw?.id, 40)}` }, 400);
    }
    const qty = Number.parseInt(raw?.qty, 10);
    if (!Number.isFinite(qty) || qty < 1 || qty > 20) {
      return json({ ok: false, error: `Quantity for ${item.name} must be between 1 and 20.` }, 400);
    }
    const rawAddons = Array.isArray(raw?.addons) ? raw.addons : [];
    const allowedAddons = new Set(item.addons || []);
    const selectedAddons = [];
    let addonsTotal = 0;
    for (const aid of rawAddons.slice(0, 5)) {
      const a = ADDONS[aid];
      if (a && allowedAddons.has(aid) && !selectedAddons.some((x) => x.id === aid)) {
        selectedAddons.push({ id: a.id, name: a.en, price: a.price });
        addonsTotal += a.price;
      }
    }
    const unitTotal = item.price + addonsTotal;
    const lineTotal = unitTotal * qty;
    subtotal += lineTotal;
    maxPrep = Math.max(maxPrep, item.prepMins || 10);
    lines.push({
      id: item.id,
      name: item.name,
      qty,
      basePrice: item.price,
      addons: selectedAddons,
      unitTotal,
      lineTotal
    });
  }

  let discount = 0;
  let appliedCoupon = null;
  if (couponCode) {
    const c = COUPONS[couponCode];
    if (!c) {
      return json({ ok: false, error: `Coupon "${couponCode}" is not valid.` }, 400);
    }
    if (subtotal < c.minSubtotal) {
      return json({ ok: false, error: `${couponCode} requires a minimum subtotal of ₹${c.minSubtotal}.` }, 400);
    }
    discount = c.percent ? Math.round((subtotal * c.percent) / 100) : Math.min(c.flat, subtotal);
    appliedCoupon = { code: couponCode, label: c.label, amount: discount };
  }

  const taxable = Math.max(0, subtotal - discount);
  const gst = Math.round(taxable * CAFE.gstRate);
  const total = taxable + gst;
  const estMins = maxPrep + Math.min(12, Math.floor(lines.reduce((s, l) => s + l.qty, 0) * 1.5));

  const ref = makeRef('ZZK');
  const waLines = lines.map((l) => {
    const addonTxt = l.addons.length ? ` (${l.addons.map((a) => `+${a.name}`).join(', ')})` : '';
    return `• ${l.qty} × ${l.name}${addonTxt} — ₹${l.lineTotal}`;
  });
  const waMessage = [
    `Hi ${CAFE.name}! Order ${ref} (${orderType.toUpperCase()})`,
    customerName ? `Name: ${customerName}` : null,
    phone ? `Phone: ${phone}` : null,
    orderType === 'dine-in' && tableNo ? `Table: ${tableNo}` : null,
    '',
    ...waLines,
    '',
    `Subtotal: ₹${subtotal}`,
    appliedCoupon ? `Discount (${appliedCoupon.code}): -₹${discount}` : null,
    `GST (5%): ₹${gst}`,
    `Total: ₹${total}`,
    note ? `Note: ${note}` : null
  ]
    .filter((x) => x !== null)
    .join('\n');

  const order = {
    ref,
    status: 'pending_confirmation',
    orderType,
    customerName: customerName || 'Guest',
    phone: phone || null,
    tableNo: orderType === 'dine-in' ? tableNo || null : null,
    note: note || null,
    items: lines,
    subtotal,
    coupon: appliedCoupon,
    gst,
    total,
    estMins,
    whatsappUrl: CAFE.wa ? waUrl(waMessage) : null,
    createdAt: new Date().toISOString()
  };

  const saved = await saveOrder(order);
  return json({ ok: true, order, storage: saved }, 201);
}
