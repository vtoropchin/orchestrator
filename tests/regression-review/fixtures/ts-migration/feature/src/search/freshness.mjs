import { daysBetween } from '../shared/time.mjs';

export function documentAgeDays(document, now = new Date()) {
  return daysBetween(document.indexedAt, now);
}

export function staleDocuments(items, maxAgeDays = 2, now = new Date()) {
  return items.filter((item) => daysBetween(item.indexedAt, now) > maxAgeDays);
}

export function bucketDocumentsByAge(items, now = new Date()) {
  const buckets = { fresh: 0, aging: 0, stale: 0 };
  for (const item of items) {
    const age = documentAgeDays(item, now);
    if (age <= 0) buckets.fresh += 1;
    else if (age <= 2) buckets.aging += 1;
    else buckets.stale += 1;
  }
  return buckets;
}
