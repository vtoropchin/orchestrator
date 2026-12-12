import { addDays, formatDate } from '../shared/dateUtils.mjs';

export const DEFAULT_TERMS_DAYS = 30;

export function invoiceDueDate(invoice) {
  return addDays(invoice.issuedAt, invoice.termsDays ?? DEFAULT_TERMS_DAYS);
}

export function isInvoiceOverdue(invoice, now = new Date()) {
  if (invoice.paidAt) return false;
  return now > invoiceDueDate(invoice);
}

export function invoiceDueLabel(invoice) {
  return formatDate(invoiceDueDate(invoice));
}
