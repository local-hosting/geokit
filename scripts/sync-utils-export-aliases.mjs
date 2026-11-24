#!/usr/bin/env node
/**
 * Add ./utils/* string aliases over core/h3/env/crosswalk/formats exports in root package.json.
 * Idempotent — skips keys that already exist.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pkgPath = join(repoRoot, 'package.json');
const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
const exportsMap = pkg.exports ?? {};

function utilsKeyFor(exportKey) {
  if (!exportKey.startsWith('./')) return null;
  if (exportKey.startsWith('./utils/') || exportKey === './utils') return null;

  if (exportKey.startsWith('./h3')) {
    const suffix = exportKey.slice('./h3'.length);
    return `./utils/h3${suffix || ''}`;
  }
  if (exportKey.startsWith('./env')) {
    const suffix = exportKey.slice('./env'.length);
    return `./utils/env${suffix || ''}`;
  }
  if (exportKey.startsWith('./crosswalk')) {
    const suffix = exportKey.slice('./crosswalk'.length);
    return `./utils/crosswalk${suffix || ''}`;
  }
  if (exportKey === './formats' || exportKey.startsWith('./formats/')) {
    return exportKey.replace('./formats', './utils/formats');
  }
  if (exportKey.startsWith('./core/h3')) {
    const suffix = exportKey.slice('./core/h3'.length);
    return `./utils/h3${suffix || ''}`;
  }
  if (exportKey.startsWith('./core/')) {
    return exportKey.replace('./core/', './utils/');
  }
  if (exportKey === './core') {
    return './utils';
  }
  return null;
}

let added = 0;
for (const [key, value] of Object.entries(exportsMap)) {
  if (typeof value === 'string') continue;
  const utilsKey = utilsKeyFor(key);
  if (!utilsKey || utilsKey in exportsMap) continue;
  exportsMap[utilsKey] = key;
  added += 1;
}

if (added > 0) {
  pkg.exports = exportsMap;
  writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`, 'utf8');
}

console.log(`[sync-utils-export-aliases] added ${added} alias keys`);