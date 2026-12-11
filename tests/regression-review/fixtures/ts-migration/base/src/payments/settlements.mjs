import * as dates from '../shared/dateUtils.mjs';

export function groupSettlementsByDay(items) {
  const buckets = new Map();
  for (const item of items) {
    const key = dates.formatDate(item.settledAt);
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(item);
  }
  return buckets;
}

export function dailySettledCents(items) {
  const rows = [];
  for (const [day, group] of groupSettlementsByDay(items)) {
    rows.push({ day, totalCents: group.reduce((sum, x) => sum + (x.amountCents ?? 0), 0) });
  }
  return rows.sort((a, b) => a.day.localeCompare(b.day));
}
