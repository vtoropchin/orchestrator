import { shiftDays, formatDay, dayStart } from '../shared/time.mjs';

export function taxPeriodDays(now = new Date(), days = 31) {
  const first = dayStart(now);
  const out = [];
  for (let i = 0; i < days; i += 1) {
    out.push(formatDay(shiftDays(first, i)));
  }
  return out;
}

export function linesInTaxPeriod(items, now = new Date(), days = 31) {
  const allowed = new Set(taxPeriodDays(now, days));
  return items.filter((item) => allowed.has(formatDay(item.postedAt)));
}
