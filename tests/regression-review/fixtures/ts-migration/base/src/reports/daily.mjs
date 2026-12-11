import * as dates from '../shared/dateUtils.mjs';

export function groupOrdersByDay(items) {
  const buckets = new Map();
  for (const item of items) {
    const key = dates.formatDate(item.placedAt);
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(item);
  }
  return buckets;
}

export function dailyRevenue(items) {
  const rows = [];
  for (const [day, group] of groupOrdersByDay(items)) {
    rows.push({ day, revenueCents: group.reduce((sum, x) => sum + (x.totalCents ?? 0), 0) });
  }
  return rows.sort((a, b) => a.day.localeCompare(b.day));
}
