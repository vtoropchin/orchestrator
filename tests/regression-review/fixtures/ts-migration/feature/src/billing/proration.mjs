import { daysBetween, dayStart } from '../shared/time.mjs';

export function prorateCents(priceCents, period, changeAt) {
  const total = daysBetween(period.start, period.end);
  if (total <= 0) return 0;
  const remaining = Math.max(0, daysBetween(dayStart(changeAt), period.end));
  return Math.round((priceCents * remaining) / total);
}

export function upgradeChargeCents(fromPlan, toPlan, period, changeAt) {
  const credit = prorateCents(fromPlan.priceCents, period, changeAt);
  const charge = prorateCents(toPlan.priceCents, period, changeAt);
  return Math.max(0, charge - credit);
}
