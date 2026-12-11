import {
  shiftDays,
  daysBetween,
  formatDay,
} from '../shared/time.mjs';

const LEAD_DAYS = [7, 3, 1];

export function dunningNotice(invoice, now = new Date()) {
  const left = daysBetween(now, invoice.dueAt);
  if (!LEAD_DAYS.includes(left)) return null;
  return {
    to: invoice.billingEmail,
    subject: `Invoice ${invoice.number} is due soon`,
    date: formatDay(invoice.dueAt),
    remindAgainOn: formatDay(shiftDays(now, 1)),
  };
}
