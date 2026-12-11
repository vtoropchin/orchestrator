import { addDays, diffDays } from '../shared/dateUtils.mjs';

const SLA_DAYS = { low: 10, normal: 5, high: 2, urgent: 1 };

function slaFor(ticket) {
  return SLA_DAYS[ticket.priority] ?? SLA_DAYS.normal;
}

export function ticketAge(ticket, now = new Date()) {
  return diffDays(now, ticket.openedAt);
}

export function daysUntilBreach(ticket, now = new Date()) {
  const deadline = addDays(ticket.openedAt, slaFor(ticket));
  return diffDays(deadline, now);
}

export function isBreached(ticket, now = new Date()) {
  return !ticket.closedAt && daysUntilBreach(ticket, now) < 0;
}
