import { shiftDays, formatDay, dayStart } from '../shared/time.mjs';

export function upcomingDays(now = new Date(), days = 60) {
  const first = dayStart(now);
  const out = [];
  for (let i = 0; i < days; i += 1) {
    out.push(formatDay(shiftDays(first, i)));
  }
  return out;
}

export function holidaysAhead(items, now = new Date(), days = 60) {
  const allowed = new Set(upcomingDays(now, days));
  return items.filter((item) => allowed.has(formatDay(item.date)));
}
