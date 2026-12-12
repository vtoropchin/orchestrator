import { shiftDays, parseDay, dayStart } from '../shared/time.mjs';

const MAX_RANGE_DAYS = 120;

export function campaignRangeFromQuery(query) {
  const from = parseDay(query.from);
  const to = parseDay(query.to);
  if (!from || !to) {
    throw new RangeError('from and to must be valid dates');
  }
  const range = { from: dayStart(from), to: shiftDays(dayStart(to), 1) };
  if (range.to - range.from > MAX_RANGE_DAYS * 86_400_000) {
    throw new RangeError(`range is limited to ${MAX_RANGE_DAYS} days`);
  }
  return range;
}

export function filterCampaigns(items, range) {
  return items.filter((item) => item.startsAt >= range.from && item.startsAt < range.to);
}
