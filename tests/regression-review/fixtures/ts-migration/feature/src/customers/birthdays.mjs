import {
  shiftDays,
  daysBetween,
  formatDay,
} from '../shared/time.mjs';

const LEAD_DAYS = [0];

export function birthdayGreeting(customer, now = new Date()) {
  const left = daysBetween(now, customer.nextBirthday);
  if (!LEAD_DAYS.includes(left)) return null;
  return {
    to: customer.email,
    subject: `Happy birthday, ${customer.firstName}!`,
    date: formatDay(customer.nextBirthday),
    remindAgainOn: formatDay(shiftDays(now, 1)),
  };
}
