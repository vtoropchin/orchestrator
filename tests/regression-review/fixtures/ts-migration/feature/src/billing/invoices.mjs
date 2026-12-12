import { shiftDays, formatDay } from '../shared/time.mjs';

export const DEFAULT_TERMS_DAYS = 30;

export function invoiceDueDate(invoice) {
  return shiftDays(invoice.issuedAt, invoice.termsDays ?? DEFAULT_TERMS_DAYS);
}

export function isInvoiceOverdue(invoice, now = new Date()) {
  if (invoice.paidAt) return false;
  return now > invoiceDueDate(invoice);
}

export function invoiceDueLabel(invoice) {
  return formatDay(invoiceDueDate(invoice));
}
