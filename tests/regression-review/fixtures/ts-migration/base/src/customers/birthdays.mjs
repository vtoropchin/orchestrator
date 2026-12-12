import {
  addDays,
  diffDays,
  formatDate,
} from '../shared/dateUtils.mjs';

const LEAD_DAYS = [0];

export function birthdayGreeting(customer, now = new Date()) {
  const left = diffDays(customer.nextBirthday, now);
  if (!LEAD_DAYS.includes(left)) return null;
  return {
    to: customer.email,
    subject: `Happy birthday, ${customer.firstName}!`,
    date: formatDate(customer.nextBirthday),
    remindAgainOn: formatDate(addDays(now, 1)),
  };
}
