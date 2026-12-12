import { formatDay, formatStamp } from '../shared/time.mjs';

export function presentPurchaseOrder(purchaseOrder) {
  return {
    id: purchaseOrder.id,
    orderedOn: formatDay(purchaseOrder.orderedAt),
    vendor: purchaseOrder.vendorId,
    lines: purchaseOrder.lineCount,
    updatedAt: formatStamp(purchaseOrder.updatedAt),
  };
}

export function presentPurchaseOrderList(items, { limit = 50 } = {}) {
  return items.slice(0, limit).map(presentPurchaseOrder);
}
