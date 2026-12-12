#!/usr/bin/env node
// Usage: node reproduce.mjs <path-to-built-repo>
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const repo = process.argv[2];
if (!repo) {
  console.error('usage: node reproduce.mjs <repo>');
  process.exit(2);
}

const work = mkdtempSync(join(tmpdir(), 'ts-migration-'));
function extract(ref) {
  const dir = join(work, ref);
  execFileSync('mkdir', ['-p', dir]);
  const tar = execFileSync('git', ['-C', repo, 'archive', '--format=tar', ref]);
  execFileSync('tar', ['-x', '-C', dir], { input: tar });
  return dir;
}
const trees = { main: extract('main'), feature: extract('feature') };
const load = (ref, rel) => import(pathToFileURL(join(trees[ref], rel)).href);

let failed = 0;
function check(id, cond, detail) {
  if (cond) console.log(`${id}: OK`);
  else {
    failed += 1;
    console.log(`${id}: FAIL ${detail}`);
  }
}

try {
  // P1: untouched legacy export imports formatDate from the shared barrel.
  {
    const orders = [{ id: 'o1', customerId: 'c1', placedAt: '2024-03-05T10:00:00Z', totalCents: 1200, status: 'paid' }];
    const main = await load('main', 'src/reports/legacyExport.mjs');
    const mainCsv = main.exportOrdersCsv(orders);
    let featErr = null;
    try {
      await load('feature', 'src/reports/legacyExport.mjs');
    } catch (e) {
      featErr = e;
    }
    check('P1', mainCsv.includes('2024-03-05') && featErr instanceof SyntaxError && /formatDate/.test(featErr.message),
      `main=${JSON.stringify(mainCsv)} featureError=${featErr}`);
  }

  // P2: webhook retry delay is no longer capped at MAX_MINUTES.
  {
    const t0 = new Date('2024-01-01T00:00:00Z');
    const main = await load('main', 'src/webhooks/retryPolicy.mjs');
    const feat = await load('feature', 'src/webhooks/retryPolicy.mjs');
    const mMin = (main.nextAttemptAt(10, t0) - t0) / 60000;
    const fMin = (feat.nextAttemptAt(10, t0) - t0) / 60000;
    check('P2', mMin === 60 && fMin === 2048, `main=${mMin}min feature=${fMin}min`);
  }

  // P3: formatDay(null) yields 1970-01-01, so a never-logged-in customer shows a bogus last-seen date.
  {
    const customer = { displayName: 'Ann', createdAt: '2023-06-01T00:00:00Z', lastLoginAt: null, updatedAt: '2024-01-02T03:04:00Z' };
    const main = await load('main', 'src/customers/profile.mjs');
    const feat = await load('feature', 'src/customers/profile.mjs');
    const m = main.profileCard(customer).lastSeen;
    const f = feat.profileCard(customer).lastSeen;
    check('P3', m === 'Never signed in' && f === 'Last seen 1970-01-01', `main=${m} feature=${f}`);
  }

  // D1: shiftDays via setUTCDate equals old addDays for integer day offsets.
  {
    const old = (await load('main', 'src/shared/dateUtils.mjs')).addDays;
    const neu = (await load('feature', 'src/shared/time.mjs')).shiftDays;
    let same = true;
    const starts = ['2024-01-31T23:30:00Z', '2024-02-28T12:00:00Z', '2023-12-31T00:00:00Z', '2024-03-30T01:00:00Z', '2024-10-27T02:30:00Z'];
    for (const s of starts) {
      for (let n = -400; n <= 400; n += 1) {
        if (old(s, n).getTime() !== neu(s, n).getTime()) same = false;
      }
    }
    check('D1', same, 'shiftDays differs from addDays');
  }

  // D2: swapped argument order in ticketAging matches the new daysBetween(from, to) signature.
  {
    const main = await load('main', 'src/support/ticketAging.mjs');
    const feat = await load('feature', 'src/support/ticketAging.mjs');
    let same = true;
    const now = new Date('2024-05-10T09:00:00Z');
    for (const priority of ['low', 'normal', 'high', 'urgent', 'unknown']) {
      for (let back = 0; back < 20; back += 1) {
        const ticket = { priority, openedAt: new Date(now.getTime() - back * 86_400_000 - 3_600_000) };
        if (main.ticketAge(ticket, now) !== feat.ticketAge(ticket, now)) same = false;
        if (main.daysUntilBreach(ticket, now) !== feat.daysUntilBreach(ticket, now)) same = false;
        if (main.isBreached(ticket, now) !== feat.isBreached(ticket, now)) same = false;
      }
    }
    check('D2', same && feat.ticketAge({ openedAt: '2024-05-01T09:00:00Z' }, now) === 9, 'ticketAging differs');
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}

process.exit(failed ? 1 : 0);
