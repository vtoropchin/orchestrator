import { formatDate, formatDateTime } from '../shared/dateUtils.mjs';

export function presentPurchaseOrder(purchaseOrder) {
  return {
    id: purchaseOrder.id,
    orderedOn: formatDate(purchaseOrder.orderedAt),
    vendor: purchaseOrder.vendorId,
    lines: purchaseOrder.lineCount,
    updatedAt: formatDateTime(purchaseOrder.updatedAt),
  };
}

export function presentPurchaseOrderList(items, { limit = 50 } = {}) {
  return items.slice(0, limit).map(presentPurchaseOrder);
}
