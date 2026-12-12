import { formatDay, formatStamp, parseDay } from '../../shared/time.mjs';

const PAGE_SIZE = 100;

export async function handleListOrders(req, repo) {
  const since = parseDay(req.query.since) ?? new Date(0);
  const rows = await repo.listOrders({ since, limit: PAGE_SIZE });
  return {
    status: 200,
    body: {
      items: rows.map((row) => ({ ...row, placedAt: formatDay(row.placedAt), updatedAt: formatStamp(row.updatedAt) })),
      since: formatStamp(since),
    },
  };
}
