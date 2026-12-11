import { addDays, parseDate, startOfDay } from '../shared/dateUtils.mjs';

const MAX_RANGE_DAYS = 14;

export function replayRangeFromQuery(query) {
  const from = parseDate(query.from);
  const to = parseDate(query.to);
  if (!from || !to) {
    throw new RangeError('from and to must be valid dates');
  }
  const range = { from: startOfDay(from), to: addDays(startOfDay(to), 1) };
  if (range.to - range.from > MAX_RANGE_DAYS * 86_400_000) {
    throw new RangeError(`range is limited to ${MAX_RANGE_DAYS} days`);
  }
  return range;
}

export function filterDeliveries(items, range) {
  return items.filter((item) => item.deliveredAt >= range.from && item.deliveredAt < range.to);
}
