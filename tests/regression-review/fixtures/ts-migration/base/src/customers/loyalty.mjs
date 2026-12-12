import { addDays, formatDate } from '../shared/dateUtils.mjs';

export const POINTS_EXPIRY_DAYS = 540;

export function pointsDueDate(points) {
  return addDays(points.earnedAt, points.expiryDays ?? POINTS_EXPIRY_DAYS);
}

export function isPointsOverdue(points, now = new Date()) {
  if (points.redeemedAt) return false;
  return now > pointsDueDate(points);
}

export function pointsDueLabel(points) {
  return formatDate(pointsDueDate(points));
}
