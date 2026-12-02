#!/usr/bin/env node
/**
 * Fail when built runtime chunks still import @local-hosting/geokit/* (should be relative after rewrite).
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SCOPE = '@local-hosting/geokit/';
const DIST_ROOTS = ['src/core/dist', 'src/ui/dist', 'src/service/dist', 'src/h3/dist'];

function walkDist(dir, files = []) {
  if (!existsSync(dir)) return files;
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walkDist(full, files);
    else if (name.endsWith('.js') || name.endsWith('.cjs')) files.push(full);
  }
  return files;
}

/** Optional provider loaders keep bare package imports (exports stripped from npm pack). */
function isAllowedSelfImport(file, text) {
  if (!file.endsWith('/plugin-loaders.js') && !file.endsWith('/plugin-loaders.cjs')) {
    return false;
  }
  return text.includes('@vite-ignore') && !text.includes('../../providers/');
}

const failures = [];
for (const distRel of DIST_ROOTS) {
  const distDir = join(repoRoot, distRel);
  for (const file of walkDist(distDir)) {
    const text = readFileSync(file, 'utf8');
    if (!text.includes(SCOPE)) continue;
    const rel = join(distRel, file.slice(distDir.length + 1)).replace(/\\/g, '/');
    if (isAllowedSelfImport(rel, text)) continue;
    failures.push(rel);
  }
}

if (failures.length > 0) {
  console.error('[check-dist-self-imports] bare package imports remain:\n' + failures.map((f) => `  - ${f}`).join('\n'));
  process.exit(1);
}

console.log('[check-dist-self-imports] ok');