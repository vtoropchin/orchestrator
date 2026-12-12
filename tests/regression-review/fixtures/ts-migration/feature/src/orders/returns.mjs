import { shiftDays, formatDay } from '../shared/time.mjs';

export const RETURN_WINDOW_DAYS = 30;

export function purchaseDueDate(purchase) {
  return shiftDays(purchase.deliveredAt, purchase.returnWindowDays ?? RETURN_WINDOW_DAYS);
}

export function isPurchaseOverdue(purchase, now = new Date()) {
  if (purchase.returnedAt) return false;
  return now > purchaseDueDate(purchase);
}

export function purchaseDueLabel(purchase) {
  return formatDay(purchaseDueDate(purchase));
}
