import { addDays, formatDate } from '../shared/dateUtils.mjs';
import { t } from '../i18n/index.mjs';

const TRANSIT_DAYS = { standard: 5, express: 2, overnight: 1 };

function skipWeekend(date) {
  const day = date.getUTCDay();
  if (day === 6) return addDays(date, 2);
  if (day === 0) return addDays(date, 1);
  return date;
}

export function estimateDelivery(shipment) {
  const transit = TRANSIT_DAYS[shipment.service] ?? TRANSIT_DAYS.standard;
  return skipWeekend(addDays(shipment.shippedAt, transit));
}

export function etaLabel(shipment, locale = 'en') {
  return t(locale, 'orders.eta', { date: formatDate(estimateDelivery(shipment)) });
}
