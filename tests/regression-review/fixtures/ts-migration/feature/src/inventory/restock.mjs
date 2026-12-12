import { shiftMinutes, formatStamp } from '../shared/time.mjs';

export class RestockScheduler {
  constructor({ intervalMinutes = 360, jitterMinutes = 20 } = {}) {
    this.intervalMinutes = intervalMinutes;
    this.jitterMinutes = jitterMinutes;
  }

  next(from, random = Math.random) {
    const jitter = Math.floor(random() * (this.jitterMinutes + 1));
    return shiftMinutes(from, this.intervalMinutes + jitter);
  }

  describe(from) {
    return `restock check next run at ${formatStamp(this.next(from, () => 0))} UTC`;
  }
}
