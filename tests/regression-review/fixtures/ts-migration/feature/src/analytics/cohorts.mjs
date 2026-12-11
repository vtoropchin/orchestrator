import { shiftDays, formatDay, dayStart } from '../shared/time.mjs';

export function cohortDays(now = new Date(), days = 14) {
  const first = dayStart(now);
  const out = [];
  for (let i = 0; i < days; i += 1) {
    out.push(formatDay(shiftDays(first, i)));
  }
  return out;
}

export function membersInCohortWindow(items, now = new Date(), days = 14) {
  const allowed = new Set(cohortDays(now, days));
  return items.filter((item) => allowed.has(formatDay(item.signedUpAt)));
}
