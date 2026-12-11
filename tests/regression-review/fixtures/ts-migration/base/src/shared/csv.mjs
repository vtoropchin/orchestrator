function escape(cell) {
  const s = cell === null || cell === undefined ? '' : String(cell);
  return /[",\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
}

export function toCsvRow(cells) {
  return cells.map(escape).join(',');
}

export function toCsv(header, rows) {
  return [toCsvRow(header), ...rows.map(toCsvRow)].join('\n') + '\n';
}
