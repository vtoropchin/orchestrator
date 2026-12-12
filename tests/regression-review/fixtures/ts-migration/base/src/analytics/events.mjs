import * as dates from '../shared/dateUtils.mjs';

export function groupEventsByDay(items) {
  const buckets = new Map();
  for (const item of items) {
    const key = dates.formatDate(item.occurredAt);
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(item);
  }
  return buckets;
}

export function dailyEventCounts(items) {
  const rows = [];
  for (const [day, group] of groupEventsByDay(items)) {
    rows.push({ day, count: group.reduce((sum, x) => sum + (x.weight ?? 0), 0) });
  }
  return rows.sort((a, b) => a.day.localeCompare(b.day));
}
