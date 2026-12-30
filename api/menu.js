import { ADDONS, CAFE, CATEGORIES, COUPONS, MENU } from './_lib/data.js';
import { cleanText, json } from './_lib/http.js';

export async function GET(request) {
  const url = new URL(request.url);
  const category = cleanText(url.searchParams.get('category'), 40).toLowerCase();
  const vegOnly = url.searchParams.get('veg') === 'true' || url.searchParams.get('veg') === '1';
  const featuredOnly = url.searchParams.get('featured') === 'true';
  const q = cleanText(url.searchParams.get('q'), 60).toLowerCase();

  let items = MENU;
  if (category && category !== 'all') {
    items = items.filter((i) => i.category === category);
  }
  if (vegOnly) {
    items = items.filter((i) => i.tag === 'Veg');
  }
  if (featuredOnly) {
    items = items.filter((i) => i.featured);
  }
  if (q) {
    items = items.filter(
      (i) =>
        i.name.toLowerCase().includes(q) ||
        i.nameHi.toLowerCase().includes(q) ||
        i.desc.toLowerCase().includes(q)
    );
  }

  return json({
    ok: true,
    currency: 'INR',
    gstRate: CAFE.gstRate,
    categories: CATEGORIES,
    addons: Object.values(ADDONS),
    coupons: Object.entries(COUPONS).map(([code, meta]) => ({ code, ...meta })),
    count: items.length,
    items
  });
}
