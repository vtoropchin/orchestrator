import { shiftDays, formatDay } from '../shared/time.mjs';

export const CREDIT_VALIDITY_DAYS = 365;

export function creditDueDate(credit) {
  return shiftDays(credit.grantedAt, credit.validityDays ?? CREDIT_VALIDITY_DAYS);
}

export function isCreditOverdue(credit, now = new Date()) {
  if (credit.consumedAt) return false;
  return now > creditDueDate(credit);
}

export function creditDueLabel(credit) {
  return formatDay(creditDueDate(credit));
}
