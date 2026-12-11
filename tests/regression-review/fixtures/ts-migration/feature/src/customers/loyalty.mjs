import { shiftDays, formatDay } from '../shared/time.mjs';

export const POINTS_EXPIRY_DAYS = 540;

export function pointsDueDate(points) {
  return shiftDays(points.earnedAt, points.expiryDays ?? POINTS_EXPIRY_DAYS);
}

export function isPointsOverdue(points, now = new Date()) {
  if (points.redeemedAt) return false;
  return now > pointsDueDate(points);
}

export function pointsDueLabel(points) {
  return formatDay(pointsDueDate(points));
}
