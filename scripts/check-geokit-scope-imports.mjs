#!/usr/bin/env node
/**
 * Enforce dependency edges: utils slices must not import ui or service;
 * service must not import ui.
 */
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const ROOT = join(import.meta.dirname, '..');
const UTILS_ROOTS = [
  join(ROOT, 'src/utils/geo'),
  join(ROOT, 'src/utils/h3'),
  join(ROOT, 'src/utils/env'),
  join(ROOT, 'src/utils/crosswalk'),
  join(ROOT, 'src/utils/formats'),
];
const SERVICE_ROOT = join(ROOT, 'src/service');
const PROVIDERS_ROOT = join(ROOT, 'src/providers');

const BAN_UI = /@local-hosting\/geokit\/ui(?:\/|['"])/;
const BAN_SERVICE = /@local-hosting\/geokit\/service(?:\/|['"])/;

async function* tsFiles(dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    if (entry.name === 'node_modules' || entry.name === 'dist') continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* tsFiles(path);
    else if (/\.tsx?$/.test(entry.name)) yield path;
  }
}

function hasBannedImportLine(line, pattern) {
  const t = line.trim();
  if (!/^(import|export)\b/.test(t)) return false;
  return pattern.test(line);
}

function checkFile(rel, text, rules) {
  const hits = [];
  const lines = text.split('\n');
  for (const { pattern, label } of rules) {
    if (lines.some((line) => hasBannedImportLine(line, pattern))) hits.push(label);
  }
  return hits.length ? { rel, hits } : null;
}

const failures = [];

for (const base of UTILS_ROOTS) {
  for await (const file of tsFiles(base)) {
    const rel = file.replace(ROOT, '');
    if (/\/tests\//.test(rel) || /\/test\//.test(rel)) continue;
    const text = await readFile(file, 'utf8');
    const bad = checkFile(rel, text, [
      { pattern: BAN_UI, label: 'utils→ui' },
      { pattern: BAN_SERVICE, label: 'utils→service' },
    ]);
    if (bad) failures.push(`${rel}: banned ${bad.hits.join(', ')}`);
  }
}

for (const base of [SERVICE_ROOT, PROVIDERS_ROOT]) {
  for await (const file of tsFiles(base)) {
    const rel = file.replace(ROOT, '');
    const text = await readFile(file, 'utf8');
    const bad = checkFile(rel, text, [{ pattern: BAN_UI, label: 'service→ui' }]);
    if (bad) failures.push(`${rel}: banned ${bad.hits.join(', ')}`);
  }
}

if (failures.length > 0) {
  console.error('[check-geokit-scope-imports] failures:\n' + failures.map((f) => `  - ${f}`).join('\n'));
  process.exit(1);
}

console.log('[check-geokit-scope-imports] ok');