import { formatDate, formatDateTime } from '../shared/dateUtils.mjs';

export function presentLabel(label) {
  return {
    id: label.id,
    printedOn: formatDate(label.printedAt),
    carrier: label.carrier,
    tracking: label.trackingNumber,
    updatedAt: formatDateTime(label.updatedAt),
  };
}

export function presentLabelList(items, { limit = 50 } = {}) {
  return items.slice(0, limit).map(presentLabel);
}
