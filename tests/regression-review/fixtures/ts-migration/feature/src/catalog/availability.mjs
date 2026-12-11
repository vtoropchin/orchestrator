import { shiftDays, formatDay, dayStart } from '../shared/time.mjs';

export function availableDays(now = new Date(), days = 21) {
  const first = dayStart(now);
  const out = [];
  for (let i = 1; i < days; i += 1) {
    out.push(formatDay(shiftDays(first, i)));
  }
  return out;
}

export function slotsInHorizon(items, now = new Date(), days = 21) {
  const allowed = new Set(availableDays(now, days));
  return items.filter((item) => allowed.has(formatDay(item.startsAt)));
}
