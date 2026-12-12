import { formatDay, formatStamp } from '../shared/time.mjs';

export function presentOrder(order) {
  return {
    id: order.id,
    placedOn: formatDay(order.placedAt),
    status: order.status,
    totalCents: order.totalCents,
    updatedAt: formatStamp(order.updatedAt),
  };
}

export function presentOrderList(items, { limit = 25 } = {}) {
  return items.slice(0, limit).map(presentOrder);
}
