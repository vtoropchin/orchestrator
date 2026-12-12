import { addDays, formatDate } from '../shared/dateUtils.mjs';

export const RETURN_WINDOW_DAYS = 30;

export function purchaseDueDate(purchase) {
  return addDays(purchase.deliveredAt, purchase.returnWindowDays ?? RETURN_WINDOW_DAYS);
}

export function isPurchaseOverdue(purchase, now = new Date()) {
  if (purchase.returnedAt) return false;
  return now > purchaseDueDate(purchase);
}

export function purchaseDueLabel(purchase) {
  return formatDate(purchaseDueDate(purchase));
}
