import { shiftMinutes, formatStamp } from '../shared/time.mjs';

export class CutoffScheduler {
  constructor({ intervalMinutes = 1440, jitterMinutes = 0 } = {}) {
    this.intervalMinutes = intervalMinutes;
    this.jitterMinutes = jitterMinutes;
  }

  next(from, random = Math.random) {
    const jitter = Math.floor(random() * (this.jitterMinutes + 1));
    return shiftMinutes(from, this.intervalMinutes + jitter);
  }

  describe(from) {
    return `carrier cutoff next run at ${formatStamp(this.next(from, () => 0))} UTC`;
  }
}
