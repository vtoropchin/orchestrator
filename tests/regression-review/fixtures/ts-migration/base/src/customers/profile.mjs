import { formatDate, formatDateTime } from '../shared/dateUtils.mjs';
import { t } from '../i18n/index.mjs';

export function profileCard(customer, locale = 'en') {
  const lastSeen = formatDate(customer.lastLoginAt);
  return {
    name: customer.displayName,
    memberSince: t(locale, 'profile.memberSince', { date: formatDate(customer.createdAt) }),
    lastSeen: lastSeen ? t(locale, 'profile.lastSeen', { date: lastSeen }) : t(locale, 'profile.neverSeen'),
    updated: formatDateTime(customer.updatedAt),
  };
}
