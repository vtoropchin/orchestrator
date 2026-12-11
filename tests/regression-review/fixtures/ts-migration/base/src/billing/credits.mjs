import { addDays, formatDate } from '../shared/dateUtils.mjs';

export const CREDIT_VALIDITY_DAYS = 365;

export function creditDueDate(credit) {
  return addDays(credit.grantedAt, credit.validityDays ?? CREDIT_VALIDITY_DAYS);
}

export function isCreditOverdue(credit, now = new Date()) {
  if (credit.consumedAt) return false;
  return now > creditDueDate(credit);
}

export function creditDueLabel(credit) {
  return formatDate(creditDueDate(credit));
}
