import { formatDay, formatStamp } from '../shared/time.mjs';
import { t } from '../i18n/index.mjs';

export function profileCard(customer, locale = 'en') {
  const lastSeen = formatDay(customer.lastLoginAt);
  return {
    name: customer.displayName,
    memberSince: t(locale, 'profile.memberSince', { date: formatDay(customer.createdAt) }),
    lastSeen: lastSeen ? t(locale, 'profile.lastSeen', { date: lastSeen }) : t(locale, 'profile.neverSeen'),
    updated: formatStamp(customer.updatedAt),
  };
}
