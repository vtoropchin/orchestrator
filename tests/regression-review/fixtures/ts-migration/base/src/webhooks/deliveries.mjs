import { formatDate, formatDateTime } from '../shared/dateUtils.mjs';

export function presentDelivery(delivery) {
  return {
    id: delivery.id,
    day: formatDate(delivery.deliveredAt),
    endpoint: delivery.endpointId,
    status: delivery.statusCode,
    updatedAt: formatDateTime(delivery.updatedAt),
  };
}

export function presentDeliveryList(items, { limit = 50 } = {}) {
  return items.slice(0, limit).map(presentDelivery);
}
