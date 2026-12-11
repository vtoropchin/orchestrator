import {
  addDays,
  diffDays,
  formatDate,
} from '../shared/dateUtils.mjs';

const LEAD_DAYS = [60, 30, 7];

export function contractRenewalNotice(contract, now = new Date()) {
  const left = diffDays(contract.endsOn, now);
  if (!LEAD_DAYS.includes(left)) return null;
  return {
    to: contract.vendorEmail,
    subject: `Contract ${contract.number} ends soon`,
    date: formatDate(contract.endsOn),
    remindAgainOn: formatDate(addDays(now, 1)),
  };
}
