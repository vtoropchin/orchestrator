import { addDays, formatDate } from '../shared/dateUtils.mjs';

export const RESPONSE_DEADLINE_DAYS = 30;

export function gdprRequestDueDate(gdprRequest) {
  return addDays(gdprRequest.receivedAt, gdprRequest.termsDays ?? RESPONSE_DEADLINE_DAYS);
}

export function isGdprRequestOverdue(gdprRequest, now = new Date()) {
  if (gdprRequest.answeredAt) return false;
  return now > gdprRequestDueDate(gdprRequest);
}

export function gdprRequestDueLabel(gdprRequest) {
  return formatDate(gdprRequestDueDate(gdprRequest));
}
