import { shiftMinutes, formatStamp } from '../shared/time.mjs';

const HOLD_MINUTES = 15;

export function reserve(stock, sku, qty, now = new Date()) {
  const available = (stock.get(sku) ?? 0) - qty;
  if (available < 0) {
    return { ok: false, reason: `only ${stock.get(sku) ?? 0} left` };
  }
  stock.set(sku, available);
  return { ok: true, sku, qty, expiresAt: shiftMinutes(now, HOLD_MINUTES) };
}

export function isExpired(reservation, now = new Date()) {
  return now >= reservation.expiresAt;
}

export function reservationNote(reservation) {
  return `${reservation.qty} x ${reservation.sku} held until ${formatStamp(reservation.expiresAt)}`;
}
