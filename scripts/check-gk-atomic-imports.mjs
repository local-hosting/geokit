#!/usr/bin/env node
/**
 * Enforce geokit UI atomic import boundaries under src/ui/components/{atoms,molecules,organisms}.
 */
import { existsSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const ROOT = join(import.meta.dirname, '..');
const UI = join(ROOT, 'src/ui');
const SCAN_ROOTS = [
  join(UI, 'components', 'atoms'),
  join(UI, 'components', 'molecules'),
  join(UI, 'components', 'organisms'),
];

const RULES = [
  { from: '/atoms/', ban: /(?:^|\/)organisms\// },
  { from: '/atoms/', ban: /(?:^|\/)molecules\// },
  { from: '/molecules/', ban: /(?:^|\/)organisms\// },
];

const reportOnly = process.argv.includes('--report-only');

function moduleSpecifierLines(text) {
  const lines = [];
  for (const line of text.split('\n')) {
    const t = line.trim();
    if (!/^(import|export)\b/.test(t)) continue;
    lines.push(line);
  }
  return lines;
}

async function* files(dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* files(path);
    else if (/\.tsx?$/.test(entry.name)) yield path;
  }
}

let failed = false;

if (existsSync(join(UI, 'ions')) || existsSync(join(UI, 'components', 'ions'))) {
  console.error('gk-atomic-imports: retire src/ui/ions and components/ions — use tokens/ions');
  failed = true;
}
const ionsIndex = join(UI, 'tokens', 'ions', 'index.css');
if (!existsSync(ionsIndex)) {
  console.error('gk-atomic-imports: missing src/ui/tokens/ions/index.css');
  failed = true;
}

for (const base of SCAN_ROOTS) {
  for await (const file of files(base)) {
    const rel = file.replace(UI, '');
    const text = await readFile(file, 'utf8');
    const lines = moduleSpecifierLines(text);
    for (const rule of RULES) {
      if (!rel.includes(rule.from)) continue;
      if (lines.some((line) => rule.ban.test(line))) {
        const msg = `gk-atomic-imports: ${rel} violates boundary for ${rule.from}`;
        if (reportOnly) console.warn(`[report] ${msg}`);
        else {
          console.error(msg);
          failed = true;
        }
      }
    }
  }
}

if (failed) process.exit(1);
if (!reportOnly) console.log('check-gk-atomic-imports: ok');