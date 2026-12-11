import { formatDate, parseDate } from '../shared/dateUtils.mjs';
import { formatMoney, sumCents } from '../shared/money.mjs';

export function monthKey(value) {
  return formatDate(value).slice(0, 7);
}

export function monthlyReport(orders, month) {
  const rows = orders.filter((o) => monthKey(o.placedAt) === month);
  return {
    month,
    orders: rows.length,
    revenue: formatMoney(sumCents(rows, (o) => o.totalCents)),
  };
}

export function parseMonth(input) {
  const d = parseDate(`${input}-01T00:00:00Z`);
  return d ? monthKey(d) : null;
}
