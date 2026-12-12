import * as time from '../shared/time.mjs';

export function groupActionsByDay(items) {
  const buckets = new Map();
  for (const item of items) {
    const key = time.formatDay(item.at);
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(item);
  }
  return buckets;
}

export function dailyActions(items) {
  const rows = [];
  for (const [day, group] of groupActionsByDay(items)) {
    rows.push({ day, actions: group.reduce((sum, x) => sum + (x.count ?? 0), 0) });
  }
  return rows.sort((a, b) => a.day.localeCompare(b.day));
}
