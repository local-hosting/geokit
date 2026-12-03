export type CsvRow = readonly (string | number | boolean | null | undefined)[];

export function csvEscape(value: string): string {
  if (/[",\n\r]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function csvCell(value: string | number | boolean | null | undefined): string {
  if (value == null) return '';
  return csvEscape(String(value));
}

export function csvSerialize(header: readonly string[], rows: readonly CsvRow[]): string {
  const lines = [header.map(csvEscape).join(',')];
  for (const row of rows) {
    lines.push(row.map(csvCell).join(','));
  }
  return `${lines.join('\n')}\n`;
}

export function saveTextFileInBrowser(
  filename: string,
  contents: string,
  mime = 'text/plain;charset=utf-8',
): void {
  if (typeof document === 'undefined' || typeof URL === 'undefined') {
    throw new Error('Browser file saving is unavailable in a non-browser environment');
  }
  const blob = new Blob([contents], { type: mime });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = 'noopener';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
