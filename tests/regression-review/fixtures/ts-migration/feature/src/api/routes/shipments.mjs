import { formatDay, formatStamp, parseDay } from '../../shared/time.mjs';

const PAGE_SIZE = 200;

export async function handleListShipments(req, repo) {
  const since = parseDay(req.query.since) ?? new Date(0);
  const rows = await repo.listShipments({ since, limit: PAGE_SIZE });
  return {
    status: 200,
    body: {
      items: rows.map((row) => ({ ...row, shippedAt: formatDay(row.shippedAt), updatedAt: formatStamp(row.updatedAt) })),
      since: formatStamp(since),
    },
  };
}
