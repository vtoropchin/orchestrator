import * as dates from '../shared/dateUtils.mjs';

export function groupSessionsByDay(items) {
  const buckets = new Map();
  for (const item of items) {
    const key = dates.formatDate(item.startedAt);
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(item);
  }
  return buckets;
}

export function dailyActiveSeconds(items) {
  const rows = [];
  for (const [day, group] of groupSessionsByDay(items)) {
    rows.push({ day, seconds: group.reduce((sum, x) => sum + (x.durationSec ?? 0), 0) });
  }
  return rows.sort((a, b) => a.day.localeCompare(b.day));
}
