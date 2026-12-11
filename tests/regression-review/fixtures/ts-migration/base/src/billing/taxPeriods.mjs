import { addDays, formatDate, startOfDay } from '../shared/dateUtils.mjs';

export function taxPeriodDays(now = new Date(), days = 31) {
  const first = startOfDay(now);
  const out = [];
  for (let i = 0; i < days; i += 1) {
    out.push(formatDate(addDays(first, i)));
  }
  return out;
}

export function linesInTaxPeriod(items, now = new Date(), days = 31) {
  const allowed = new Set(taxPeriodDays(now, days));
  return items.filter((item) => allowed.has(formatDate(item.postedAt)));
}
