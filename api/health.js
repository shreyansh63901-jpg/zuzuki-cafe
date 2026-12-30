import { CAFE } from './_lib/data.js';
import { getCafeClock, json } from './_lib/http.js';
import { getStorageMode } from './_lib/store.js';

export async function GET() {
  const clock = getCafeClock();
  return json({
    ok: true,
    service: 'zuzuki-cafe-api',
    version: '2.0.0',
    cafe: {
      name: CAFE.name,
      openHour: CAFE.openHour,
      closeHour: CAFE.closeHour,
      timezone: CAFE.timezone
    },
    clock,
    storageMode: getStorageMode()
  });
}
