#!/usr/bin/env node
/**
 * Guard root package.json exports: no _impl or ui/lib paths in public graph.
 */
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(join(repoRoot, 'package.json'), 'utf8'));
const exportsMap = pkg.exports ?? {};

const failures = [];

for (const [key, entry] of Object.entries(exportsMap)) {
  const paths = [];
  if (typeof entry === 'string') {
    paths.push(entry);
  } else {
    for (const v of Object.values(entry)) {
      if (typeof v === 'string') paths.push(v);
    }
  }
  const joined = `${key} ${paths.join(' ')}`;
  if (/\/lib\//.test(key)) {
    failures.push(`${key}: retired ui/lib export path`);
  }
  if (/\/lib\//.test(joined) && key.startsWith('./ui/')) {
    failures.push(`${key}: retired ui/lib export path in types/import`);
  }
  if (/\/_impl\//.test(joined)) {
    failures.push(`${key}: _impl must not appear in export map (use src/ui/core/facades)`);
  }
  if (typeof entry === 'object' && typeof entry.source === 'string') {
    if (/\/\.\//.test(entry.source) || entry.source.startsWith('././')) {
      failures.push(`${key}: malformed export source "${entry.source}"`);
    }
    const sourcePath = join(repoRoot, entry.source.replace(/^\.\//, ''));
    if (!existsSync(sourcePath)) {
      failures.push(`${key}: export source missing on disk: ${entry.source}`);
    }
  }
}

if (failures.length > 0) {
  console.error('[check-public-exports] failures:\n' + failures.map((f) => `  - ${f}`).join('\n'));
  process.exit(1);
}

console.log('[check-public-exports] ok');