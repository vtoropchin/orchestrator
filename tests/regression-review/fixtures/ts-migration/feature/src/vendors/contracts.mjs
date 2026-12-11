import {
  shiftDays,
  daysBetween,
  formatDay,
} from '../shared/time.mjs';

const LEAD_DAYS = [60, 30, 7];

export function contractRenewalNotice(contract, now = new Date()) {
  const left = daysBetween(now, contract.endsOn);
  if (!LEAD_DAYS.includes(left)) return null;
  return {
    to: contract.vendorEmail,
    subject: `Contract ${contract.number} ends soon`,
    date: formatDay(contract.endsOn),
    remindAgainOn: formatDay(shiftDays(now, 1)),
  };
}
