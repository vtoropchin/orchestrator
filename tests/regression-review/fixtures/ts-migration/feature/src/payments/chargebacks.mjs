import {
  shiftDays,
  daysBetween,
  formatDay,
} from '../shared/time.mjs';

const LEAD_DAYS = [5, 2, 1];

export function disputeDeadlineNotice(dispute, now = new Date()) {
  const left = daysBetween(now, dispute.respondBy);
  if (!LEAD_DAYS.includes(left)) return null;
  return {
    to: dispute.merchantEmail,
    subject: `Chargeback ${dispute.id} needs evidence`,
    date: formatDay(dispute.respondBy),
    remindAgainOn: formatDay(shiftDays(now, 1)),
  };
}
