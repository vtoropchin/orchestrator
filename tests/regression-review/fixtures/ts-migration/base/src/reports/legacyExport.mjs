import { formatDate, toCsvRow } from '../shared/index.mjs';

const HEADER = ['order_id', 'customer_id', 'placed_on', 'total_cents', 'status'];

export function exportOrdersCsv(orders) {
  const lines = [toCsvRow(HEADER)];
  for (const order of orders) {
    lines.push(
      toCsvRow([order.id, order.customerId, formatDate(order.placedAt), order.totalCents, order.status]),
    );
  }
  return lines.join('\r\n');
}
