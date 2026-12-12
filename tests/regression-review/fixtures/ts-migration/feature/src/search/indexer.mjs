import { shiftMinutes, formatStamp } from '../shared/time.mjs';

export class ReindexScheduler {
  constructor({ intervalMinutes = 10, jitterMinutes = 2 } = {}) {
    this.intervalMinutes = intervalMinutes;
    this.jitterMinutes = jitterMinutes;
  }

  next(from, random = Math.random) {
    const jitter = Math.floor(random() * (this.jitterMinutes + 1));
    return shiftMinutes(from, this.intervalMinutes + jitter);
  }

  describe(from) {
    return `search reindex next run at ${formatStamp(this.next(from, () => 0))} UTC`;
  }
}
