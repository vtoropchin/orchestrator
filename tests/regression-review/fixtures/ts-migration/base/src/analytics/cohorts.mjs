import { addDays, formatDate, startOfDay } from '../shared/dateUtils.mjs';

export function cohortDays(now = new Date(), days = 14) {
  const first = startOfDay(now);
  const out = [];
  for (let i = 0; i < days; i += 1) {
    out.push(formatDate(addDays(first, i)));
  }
  return out;
}

export function membersInCohortWindow(items, now = new Date(), days = 14) {
  const allowed = new Set(cohortDays(now, days));
  return items.filter((item) => allowed.has(formatDate(item.signedUpAt)));
}
