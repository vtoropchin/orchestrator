import { diffDays } from '../shared/dateUtils.mjs';

export function holdAgeDays(hold, now = new Date()) {
  return diffDays(now, hold.placedAt);
}

export function staleHolds(items, maxAgeDays = 5, now = new Date()) {
  return items.filter((item) => diffDays(now, item.placedAt) > maxAgeDays);
}

export function bucketHoldsByAge(items, now = new Date()) {
  const buckets = { fresh: 0, aging: 0, stale: 0 };
  for (const item of items) {
    const age = holdAgeDays(item, now);
    if (age <= 1) buckets.fresh += 1;
    else if (age <= 5) buckets.aging += 1;
    else buckets.stale += 1;
  }
  return buckets;
}
