import { shiftDays, formatDay, dayStart } from '../shared/time.mjs';

export function digestDays(now = new Date(), days = 7) {
  const first = dayStart(now);
  const out = [];
  for (let i = 0; i < days; i += 1) {
    out.push(formatDay(shiftDays(first, i)));
  }
  return out;
}

export function itemsForDigest(items, now = new Date(), days = 7) {
  const allowed = new Set(digestDays(now, days));
  return items.filter((item) => allowed.has(formatDay(item.createdAt)));
}
