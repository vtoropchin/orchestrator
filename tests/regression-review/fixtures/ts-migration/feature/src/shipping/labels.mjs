import { formatDay, formatStamp } from '../shared/time.mjs';

export function presentLabel(label) {
  return {
    id: label.id,
    printedOn: formatDay(label.printedAt),
    carrier: label.carrier,
    tracking: label.trackingNumber,
    updatedAt: formatStamp(label.updatedAt),
  };
}

export function presentLabelList(items, { limit = 50 } = {}) {
  return items.slice(0, limit).map(presentLabel);
}
