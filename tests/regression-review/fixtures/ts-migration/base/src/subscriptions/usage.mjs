import * as dates from '../shared/dateUtils.mjs';

export function groupRecordsByDay(items) {
  const buckets = new Map();
  for (const item of items) {
    const key = dates.formatDate(item.recordedAt);
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(item);
  }
  return buckets;
}

export function dailyUsage(items) {
  const rows = [];
  for (const [day, group] of groupRecordsByDay(items)) {
    rows.push({ day, units: group.reduce((sum, x) => sum + (x.quantity ?? 0), 0) });
  }
  return rows.sort((a, b) => a.day.localeCompare(b.day));
}
