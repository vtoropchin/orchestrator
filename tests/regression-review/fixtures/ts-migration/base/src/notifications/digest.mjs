import { addDays, formatDate, startOfDay } from '../shared/dateUtils.mjs';

export function digestDays(now = new Date(), days = 7) {
  const first = startOfDay(now);
  const out = [];
  for (let i = 0; i < days; i += 1) {
    out.push(formatDate(addDays(first, i)));
  }
  return out;
}

export function itemsForDigest(items, now = new Date(), days = 7) {
  const allowed = new Set(digestDays(now, days));
  return items.filter((item) => allowed.has(formatDate(item.createdAt)));
}
