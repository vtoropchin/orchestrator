import { addMinutes, formatDateTime } from '../shared/dateUtils.mjs';

export class ReminderScheduler {
  constructor({ intervalMinutes = 60, jitterMinutes = 5 } = {}) {
    this.intervalMinutes = intervalMinutes;
    this.jitterMinutes = jitterMinutes;
  }

  next(from, random = Math.random) {
    const jitter = Math.floor(random() * (this.jitterMinutes + 1));
    return addMinutes(from, this.intervalMinutes + jitter);
  }

  describe(from) {
    return `reminder dispatch next run at ${formatDateTime(this.next(from, () => 0))} UTC`;
  }
}
