import { addMinutes, formatDateTime } from '../shared/dateUtils.mjs';

export class SessionSweepScheduler {
  constructor({ intervalMinutes = 15, jitterMinutes = 0 } = {}) {
    this.intervalMinutes = intervalMinutes;
    this.jitterMinutes = jitterMinutes;
  }

  next(from, random = Math.random) {
    const jitter = Math.floor(random() * (this.jitterMinutes + 1));
    return addMinutes(from, this.intervalMinutes + jitter);
  }

  describe(from) {
    return `session sweep next run at ${formatDateTime(this.next(from, () => 0))} UTC`;
  }
}
