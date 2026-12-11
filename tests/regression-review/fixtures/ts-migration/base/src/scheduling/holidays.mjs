import { addDays, formatDate, startOfDay } from '../shared/dateUtils.mjs';

export function upcomingDays(now = new Date(), days = 60) {
  const first = startOfDay(now);
  const out = [];
  for (let i = 0; i < days; i += 1) {
    out.push(formatDate(addDays(first, i)));
  }
  return out;
}

export function holidaysAhead(items, now = new Date(), days = 60) {
  const allowed = new Set(upcomingDays(now, days));
  return items.filter((item) => allowed.has(formatDate(item.date)));
}
