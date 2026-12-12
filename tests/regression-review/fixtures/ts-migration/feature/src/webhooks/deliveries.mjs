import { formatDay, formatStamp } from '../shared/time.mjs';

export function presentDelivery(delivery) {
  return {
    id: delivery.id,
    day: formatDay(delivery.deliveredAt),
    endpoint: delivery.endpointId,
    status: delivery.statusCode,
    updatedAt: formatStamp(delivery.updatedAt),
  };
}

export function presentDeliveryList(items, { limit = 50 } = {}) {
  return items.slice(0, limit).map(presentDelivery);
}
