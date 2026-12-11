import {
  shiftDays,
  daysBetween,
  formatDay,
} from '../shared/time.mjs';

const LEAD_DAYS = [14, 7, 2];

export function expiryAlert(batch, now = new Date()) {
  const left = daysBetween(now, batch.expiresAt);
  if (!LEAD_DAYS.includes(left)) return null;
  return {
    to: batch.ownerEmail,
    subject: `Batch ${batch.code} expires soon`,
    date: formatDay(batch.expiresAt),
    remindAgainOn: formatDay(shiftDays(now, 1)),
  };
}
