import { daysBetween } from '../shared/time.mjs';

export function ticketAgeDays(ticket, now = new Date()) {
  return daysBetween(ticket.lastReplyAt, now);
}

export function staleTickets(items, maxAgeDays = 4, now = new Date()) {
  return items.filter((item) => daysBetween(item.lastReplyAt, now) > maxAgeDays);
}

export function bucketTicketsByAge(items, now = new Date()) {
  const buckets = { fresh: 0, aging: 0, stale: 0 };
  for (const item of items) {
    const age = ticketAgeDays(item, now);
    if (age <= 1) buckets.fresh += 1;
    else if (age <= 4) buckets.aging += 1;
    else buckets.stale += 1;
  }
  return buckets;
}
