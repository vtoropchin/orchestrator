import { addDays, formatDate, startOfDay } from '../shared/dateUtils.mjs';

export function availableDays(now = new Date(), days = 21) {
  const first = startOfDay(now);
  const out = [];
  for (let i = 1; i < days; i += 1) {
    out.push(formatDate(addDays(first, i)));
  }
  return out;
}

export function slotsInHorizon(items, now = new Date(), days = 21) {
  const allowed = new Set(availableDays(now, days));
  return items.filter((item) => allowed.has(formatDate(item.startsAt)));
}
