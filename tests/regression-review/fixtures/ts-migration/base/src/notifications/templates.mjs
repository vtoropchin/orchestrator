import { formatDate, formatDateTime } from '../shared/dateUtils.mjs';

export function presentNotification(notification) {
  return {
    id: notification.id,
    sentOn: formatDate(notification.sentAt),
    channel: notification.channel,
    template: notification.templateId,
    updatedAt: formatDateTime(notification.updatedAt),
  };
}

export function presentNotificationList(items, { limit = 50 } = {}) {
  return items.slice(0, limit).map(presentNotification);
}
