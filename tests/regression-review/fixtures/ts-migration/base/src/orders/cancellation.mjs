import { addMinutes, formatDateTime } from '../shared/dateUtils.mjs';

const FREE_CANCEL_MINUTES = 30;
const CANCELLABLE = new Set(['pending', 'paid']);

export function cancellationDeadline(order) {
  return addMinutes(order.placedAt, FREE_CANCEL_MINUTES);
}

export function canCancel(order, now = new Date()) {
  if (!CANCELLABLE.has(order.status)) return { allowed: false, fee: false };
  return { allowed: true, fee: now > cancellationDeadline(order) };
}

export function cancellationHint(order) {
  return `free cancellation until ${formatDateTime(cancellationDeadline(order))}`;
}
