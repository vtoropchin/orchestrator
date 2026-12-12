import { daysBetween } from '../shared/time.mjs';

export function cohortMemberAgeDays(cohortMember, now = new Date()) {
  return daysBetween(cohortMember.signedUpAt, now);
}

export function staleMembers(items, maxAgeDays = 30, now = new Date()) {
  return items.filter((item) => daysBetween(item.signedUpAt, now) > maxAgeDays);
}

export function bucketMembersByAge(items, now = new Date()) {
  const buckets = { fresh: 0, aging: 0, stale: 0 };
  for (const item of items) {
    const age = cohortMemberAgeDays(item, now);
    if (age <= 7) buckets.fresh += 1;
    else if (age <= 30) buckets.aging += 1;
    else buckets.stale += 1;
  }
  return buckets;
}
