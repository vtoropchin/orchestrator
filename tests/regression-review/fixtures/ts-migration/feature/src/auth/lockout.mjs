import { daysBetween } from '../shared/time.mjs';

export function lockAgeDays(lock, now = new Date()) {
  return daysBetween(lock.lockedAt, now);
}

export function staleLocks(items, maxAgeDays = 3, now = new Date()) {
  return items.filter((item) => daysBetween(item.lockedAt, now) > maxAgeDays);
}

export function bucketLocksByAge(items, now = new Date()) {
  const buckets = { fresh: 0, aging: 0, stale: 0 };
  for (const item of items) {
    const age = lockAgeDays(item, now);
    if (age <= 1) buckets.fresh += 1;
    else if (age <= 3) buckets.aging += 1;
    else buckets.stale += 1;
  }
  return buckets;
}
