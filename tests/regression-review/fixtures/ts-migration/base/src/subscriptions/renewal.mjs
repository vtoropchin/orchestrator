import { addDays, formatDate } from '../shared/dateUtils.mjs';

export const DEFAULT_PERIOD_DAYS = 30;

export function subscriptionDueDate(subscription) {
  return addDays(subscription.currentPeriodStart, subscription.periodDays ?? DEFAULT_PERIOD_DAYS);
}

export function isSubscriptionOverdue(subscription, now = new Date()) {
  if (subscription.canceledAt) return false;
  return now > subscriptionDueDate(subscription);
}

export function subscriptionDueLabel(subscription) {
  return formatDate(subscriptionDueDate(subscription));
}
