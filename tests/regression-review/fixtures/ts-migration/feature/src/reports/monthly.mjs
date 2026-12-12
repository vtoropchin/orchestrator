import { formatDay, parseDay } from '../shared/time.mjs';
import { formatMoney, sumCents } from '../shared/money.mjs';

export function monthKey(value) {
  return formatDay(value).slice(0, 7);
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
  const d = parseDay(`${input}-01T00:00:00Z`);
  return d ? monthKey(d) : null;
}
