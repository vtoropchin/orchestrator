import { formatDay, formatStamp } from '../shared/time.mjs';

export function presentNotification(notification) {
  return {
    id: notification.id,
    sentOn: formatDay(notification.sentAt),
    channel: notification.channel,
    template: notification.templateId,
    updatedAt: formatStamp(notification.updatedAt),
  };
}

export function presentNotificationList(items, { limit = 50 } = {}) {
  return items.slice(0, limit).map(presentNotification);
}
