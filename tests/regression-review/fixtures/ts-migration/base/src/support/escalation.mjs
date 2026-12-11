import { diffDays } from '../shared/dateUtils.mjs';

export function ticketAgeDays(ticket, now = new Date()) {
  return diffDays(now, ticket.lastReplyAt);
}

export function staleTickets(items, maxAgeDays = 4, now = new Date()) {
  return items.filter((item) => diffDays(now, item.lastReplyAt) > maxAgeDays);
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
