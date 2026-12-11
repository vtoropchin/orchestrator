import { formatDay, formatStamp } from '../shared/time.mjs';

export function presentBooking(booking) {
  return {
    id: booking.id,
    day: formatDay(booking.startsAt),
    resource: booking.resourceId,
    updatedAt: formatStamp(booking.updatedAt),
  };
}

export function presentBookingList(items, { limit = 50 } = {}) {
  return items.slice(0, limit).map(presentBooking);
}
