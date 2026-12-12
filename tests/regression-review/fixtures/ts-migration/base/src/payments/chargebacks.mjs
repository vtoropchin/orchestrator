import {
  addDays,
  diffDays,
  formatDate,
} from '../shared/dateUtils.mjs';

const LEAD_DAYS = [5, 2, 1];

export function disputeDeadlineNotice(dispute, now = new Date()) {
  const left = diffDays(dispute.respondBy, now);
  if (!LEAD_DAYS.includes(left)) return null;
  return {
    to: dispute.merchantEmail,
    subject: `Chargeback ${dispute.id} needs evidence`,
    date: formatDate(dispute.respondBy),
    remindAgainOn: formatDate(addDays(now, 1)),
  };
}
