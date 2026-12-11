import { daysBetween } from '../shared/time.mjs';

export function customerAgeDays(customer, now = new Date()) {
  return daysBetween(customer.lastOrderAt, now);
}

export function staleCustomers(items, maxAgeDays = 180, now = new Date()) {
  return items.filter((item) => daysBetween(item.lastOrderAt, now) > maxAgeDays);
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
