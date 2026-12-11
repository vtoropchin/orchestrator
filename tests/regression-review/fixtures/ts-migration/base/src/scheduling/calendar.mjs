import { formatDate, formatDateTime } from '../shared/dateUtils.mjs';

export function presentBooking(booking) {
  return {
    id: booking.id,
    day: formatDate(booking.startsAt),
    resource: booking.resourceId,
    updatedAt: formatDateTime(booking.updatedAt),
  };
}

export function presentBookingList(items, { limit = 50 } = {}) {
  return items.slice(0, limit).map(presentBooking);
}
