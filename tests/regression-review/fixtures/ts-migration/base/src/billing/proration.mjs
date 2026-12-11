import { diffDays, startOfDay } from '../shared/dateUtils.mjs';

export function prorateCents(priceCents, period, changeAt) {
  const total = diffDays(period.end, period.start);
  if (total <= 0) return 0;
  const remaining = Math.max(0, diffDays(period.end, startOfDay(changeAt)));
  return Math.round((priceCents * remaining) / total);
}

export function upgradeChargeCents(fromPlan, toPlan, period, changeAt) {
  const credit = prorateCents(fromPlan.priceCents, period, changeAt);
  const charge = prorateCents(toPlan.priceCents, period, changeAt);
  return Math.max(0, charge - credit);
}
