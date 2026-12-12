import {
  addDays,
  diffDays,
  formatDate,
} from '../shared/dateUtils.mjs';

const LEAD_DAYS = [7, 3, 1];

export function dunningNotice(invoice, now = new Date()) {
  const left = diffDays(invoice.dueAt, now);
  if (!LEAD_DAYS.includes(left)) return null;
  return {
    to: invoice.billingEmail,
    subject: `Invoice ${invoice.number} is due soon`,
    date: formatDate(invoice.dueAt),
    remindAgainOn: formatDate(addDays(now, 1)),
  };
}
