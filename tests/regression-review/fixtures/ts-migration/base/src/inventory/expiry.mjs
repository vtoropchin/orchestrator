import {
  addDays,
  diffDays,
  formatDate,
} from '../shared/dateUtils.mjs';

const LEAD_DAYS = [14, 7, 2];

export function expiryAlert(batch, now = new Date()) {
  const left = diffDays(batch.expiresAt, now);
  if (!LEAD_DAYS.includes(left)) return null;
  return {
    to: batch.ownerEmail,
    subject: `Batch ${batch.code} expires soon`,
    date: formatDate(batch.expiresAt),
    remindAgainOn: formatDate(addDays(now, 1)),
  };
}
