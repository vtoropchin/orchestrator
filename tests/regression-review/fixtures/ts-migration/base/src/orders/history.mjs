import { formatDate, formatDateTime } from '../shared/dateUtils.mjs';

export function presentOrder(order) {
  return {
    id: order.id,
    placedOn: formatDate(order.placedAt),
    status: order.status,
    totalCents: order.totalCents,
    updatedAt: formatDateTime(order.updatedAt),
  };
}

export function presentOrderList(items, { limit = 25 } = {}) {
  return items.slice(0, limit).map(presentOrder);
}
