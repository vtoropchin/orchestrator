import { shiftDays, daysBetween } from '../shared/time.mjs';

const SLA_DAYS = { low: 10, normal: 5, high: 2, urgent: 1 };

function slaFor(ticket) {
  return SLA_DAYS[ticket.priority] ?? SLA_DAYS.normal;
}

export function ticketAge(ticket, now = new Date()) {
  return daysBetween(ticket.openedAt, now);
}

export function daysUntilBreach(ticket, now = new Date()) {
  const deadline = shiftDays(ticket.openedAt, slaFor(ticket));
  return daysBetween(now, deadline);
}

export function isBreached(ticket, now = new Date()) {
  return !ticket.closedAt && daysUntilBreach(ticket, now) < 0;
}
