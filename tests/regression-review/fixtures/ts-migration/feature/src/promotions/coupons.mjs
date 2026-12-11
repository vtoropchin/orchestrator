import { shiftDays, formatDay } from '../shared/time.mjs';

export const COUPON_VALID_DAYS = 14;

export function couponDueDate(coupon) {
  return shiftDays(coupon.issuedAt, coupon.validDays ?? COUPON_VALID_DAYS);
}

export function isCouponOverdue(coupon, now = new Date()) {
  if (coupon.usedAt) return false;
  return now > couponDueDate(coupon);
}

export function couponDueLabel(coupon) {
  return formatDay(couponDueDate(coupon));
}
