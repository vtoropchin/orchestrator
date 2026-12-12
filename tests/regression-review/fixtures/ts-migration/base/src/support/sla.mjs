import { addDays, formatDate } from '../shared/dateUtils.mjs';

export const FIRST_RESPONSE_DAYS = 1;

export function ticketDueDate(ticket) {
  return addDays(ticket.openedAt, ticket.responseDays ?? FIRST_RESPONSE_DAYS);
}

export function isTicketOverdue(ticket, now = new Date()) {
  if (ticket.firstResponseAt) return false;
  return now > ticketDueDate(ticket);
}

export function ticketDueLabel(ticket) {
  return formatDate(ticketDueDate(ticket));
}
