import { addDays, formatDate } from '../shared/dateUtils.mjs';

export const INVITE_TTL_DAYS = 7;

export function inviteDueDate(invite) {
  return addDays(invite.sentAt, invite.ttlDays ?? INVITE_TTL_DAYS);
}

export function isInviteOverdue(invite, now = new Date()) {
  if (invite.acceptedAt) return false;
  return now > inviteDueDate(invite);
}

export function inviteDueLabel(invite) {
  return formatDate(inviteDueDate(invite));
}
