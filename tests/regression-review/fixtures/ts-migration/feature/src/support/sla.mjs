import { shiftDays, formatDay } from '../shared/time.mjs';

export const FIRST_RESPONSE_DAYS = 1;

export function ticketDueDate(ticket) {
  return shiftDays(ticket.openedAt, ticket.responseDays ?? FIRST_RESPONSE_DAYS);
}

export function isTicketOverdue(ticket, now = new Date()) {
  if (ticket.firstResponseAt) return false;
  return now > ticketDueDate(ticket);
}

export function ticketDueLabel(ticket) {
  return formatDay(ticketDueDate(ticket));
}
