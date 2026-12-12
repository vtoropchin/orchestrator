import { addDays, formatDate } from '../shared/dateUtils.mjs';

export const SHIP_WITHIN_DAYS = 2;

export function orderDueDate(order) {
  return addDays(order.placedAt, order.shipWithinDays ?? SHIP_WITHIN_DAYS);
}

export function isOrderOverdue(order, now = new Date()) {
  if (order.shippedAt) return false;
  return now > orderDueDate(order);
}

export function orderDueLabel(order) {
  return formatDate(orderDueDate(order));
}
