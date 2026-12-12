import { shiftDays, formatDay } from '../shared/time.mjs';

export const RESPONSE_DEADLINE_DAYS = 30;

export function gdprRequestDueDate(gdprRequest) {
  return shiftDays(gdprRequest.receivedAt, gdprRequest.termsDays ?? RESPONSE_DEADLINE_DAYS);
}

export function isGdprRequestOverdue(gdprRequest, now = new Date()) {
  if (gdprRequest.answeredAt) return false;
  return now > gdprRequestDueDate(gdprRequest);
}

export function gdprRequestDueLabel(gdprRequest) {
  return formatDay(gdprRequestDueDate(gdprRequest));
}
