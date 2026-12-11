import { formatDay, formatStamp, parseDay } from '../../shared/time.mjs';

const PAGE_SIZE = 100;

export async function handleListInvoices(req, repo) {
  const since = parseDay(req.query.since) ?? new Date(0);
  const rows = await repo.listInvoices({ since, limit: PAGE_SIZE });
  return {
    status: 200,
    body: {
      items: rows.map((row) => ({ ...row, issuedAt: formatDay(row.issuedAt), updatedAt: formatStamp(row.updatedAt) })),
      since: formatStamp(since),
    },
  };
}
