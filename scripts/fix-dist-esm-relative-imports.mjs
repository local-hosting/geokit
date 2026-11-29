#!/usr/bin/env node
/**
 * Ensure relative ESM imports in dist include a `.js` extension (Node 20+ resolution).
 */
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIST_ROOTS = ['src/core/dist', 'src/ui/dist', 'src/service/dist', 'src/h3/dist'];

const REL_IMPORT =
  /(?<=(?:from|export\s+\*\s+from|import\s*\()\s*["'])(\.\.?\/[^"']+)(?=["'])/g;

function walkDist(dir, files = []) {
  if (!existsSync(dir)) return files;
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walkDist(full, files);
    else if (name.endsWith('.js')) files.push(full);
  }
  return files;
}

function resolveSpecifier(dir, base) {
  if (base.endsWith('.json') || base.endsWith('.css')) return base;
  const bare = base.endsWith('.js') ? base.slice(0, -3) : base;
  const asJs = join(dir, `${bare}.js`);
  const asIndex = join(dir, bare, 'index.js');
  if (existsSync(asJs)) return `${bare}.js`;
  if (existsSync(asIndex)) return `${bare}/index.js`;
  return base.endsWith('.js') ? base : null;
}

function fixFile(file) {
  const text = readFileSync(file, 'utf8');
  let changed = false;
  const next = text.replace(REL_IMPORT, (match, base) => {
    const resolved = resolveSpecifier(dirname(file), base);
    if (!resolved || resolved === base) return match;
    changed = true;
    return resolved;
  });
  if (changed) writeFileSync(file, next, 'utf8');
  return changed;
}

let count = 0;
for (const rel of DIST_ROOTS) {
  for (const file of walkDist(join(repoRoot, rel))) {
    if (fixFile(file)) count++;
  }
}

console.log(`[fix-dist-esm-relative-imports] updated ${count} file(s)`);