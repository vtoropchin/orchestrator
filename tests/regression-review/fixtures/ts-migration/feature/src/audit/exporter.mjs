import { shiftDays, parseDay, dayStart } from '../shared/time.mjs';

const MAX_RANGE_DAYS = 366;

export function auditRangeFromQuery(query) {
  const from = parseDay(query.from);
  const to = parseDay(query.to);
  if (!from || !to) {
    throw new TypeError('from and to must be valid dates');
  }
  const range = { from: dayStart(from), to: shiftDays(dayStart(to), 1) };
  if (range.to - range.from > MAX_RANGE_DAYS * 86_400_000) {
    throw new TypeError(`range is limited to ${MAX_RANGE_DAYS} days`);
  }
  return range;
}

export function filterEntries(items, range) {
  return items.filter((item) => item.recordedAt >= range.from && item.recordedAt < range.to);
}
