import { addDays, parseDate, startOfDay } from '../shared/dateUtils.mjs';

const MAX_RANGE_DAYS = 120;

export function campaignRangeFromQuery(query) {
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

export function filterCampaigns(items, range) {
  return items.filter((item) => item.startsAt >= range.from && item.startsAt < range.to);
}
