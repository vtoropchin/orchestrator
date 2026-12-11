import { formatDay, formatStamp, parseDay } from '../../shared/time.mjs';

const PAGE_SIZE = 50;

export async function handleListCustomers(req, repo) {
  const since = parseDay(req.query.since) ?? new Date(0);
  const rows = await repo.listCustomers({ since, limit: PAGE_SIZE });
  return {
    status: 200,
    body: {
      items: rows.map((row) => ({ ...row, createdAt: formatDay(row.createdAt), updatedAt: formatStamp(row.updatedAt) })),
      since: formatStamp(since),
    },
  };
}
