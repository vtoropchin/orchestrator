import * as dates from '../shared/dateUtils.mjs';

export function groupCountsByDay(items) {
  const buckets = new Map();
  for (const item of items) {
    const key = dates.formatDate(item.countedAt);
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(item);
  }
  return buckets;
}

export function dailyVariance(items) {
  const rows = [];
  for (const [day, group] of groupCountsByDay(items)) {
    rows.push({ day, variance: group.reduce((sum, x) => sum + (x.delta ?? 0), 0) });
  }
  return rows.sort((a, b) => a.day.localeCompare(b.day));
}
