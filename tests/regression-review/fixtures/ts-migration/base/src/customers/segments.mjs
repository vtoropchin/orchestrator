import { diffDays } from '../shared/dateUtils.mjs';

export function customerAgeDays(customer, now = new Date()) {
  return diffDays(now, customer.lastOrderAt);
}

export function staleCustomers(items, maxAgeDays = 180, now = new Date()) {
  return items.filter((item) => diffDays(now, item.lastOrderAt) > maxAgeDays);
}

export function bucketCustomersByAge(items, now = new Date()) {
  const buckets = { fresh: 0, aging: 0, stale: 0 };
  for (const item of items) {
    const age = customerAgeDays(item, now);
    if (age <= 30) buckets.fresh += 1;
    else if (age <= 180) buckets.aging += 1;
    else buckets.stale += 1;
  }
  return buckets;
}
