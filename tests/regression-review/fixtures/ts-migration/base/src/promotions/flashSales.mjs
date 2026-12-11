import { addDays, formatDate, startOfDay } from '../shared/dateUtils.mjs';

export function flashSaleDays(now = new Date(), days = 7) {
  const first = startOfDay(now);
  const out = [];
  for (let i = 0; i < days; i += 1) {
    out.push(formatDate(addDays(first, i)));
  }
  return out;
}

export function salesThisWeek(items, now = new Date(), days = 7) {
  const allowed = new Set(flashSaleDays(now, days));
  return items.filter((item) => allowed.has(formatDate(item.startsAt)));
}
