#!/usr/bin/env node
/** Fail when root exports still point outside publish dist trees (after strip-publish-exports). */
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  isPublishDistPath,
  pathExistsInRepo,
  pickDistRuntime,
} from './strip-publish-exports.mjs';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(join(repoRoot, 'package.json'), 'utf8'));

const failures = [];

for (const [subpath, conditions] of Object.entries(pkg.exports ?? {})) {
  if (!conditions || typeof conditions !== 'object' || Array.isArray(conditions)) continue;

  if ('source' in conditions) {
    failures.push(`${subpath}: "source" must be stripped before npm publish`);
  }

  for (const [condition, relPath] of Object.entries(conditions)) {
    if (typeof relPath !== 'string' || !relPath.startsWith('./')) continue;
    if (!isPublishDistPath(relPath)) {
      failures.push(`${subpath}.${condition}: not under src/*/dist (${relPath})`);
      continue;
    }
    if (!pathExistsInRepo(repoRoot, relPath)) {
      failures.push(`${subpath}.${condition}: missing file ${relPath}`);
    }
  }

  const runtime = pickDistRuntime(conditions);
  if (!runtime) {
    failures.push(`${subpath}: no import/default/require runtime`);
  }
  const isCssAsset = typeof runtime === 'string' && runtime.endsWith('.css');
  if (
    !isCssAsset &&
    (typeof conditions.types !== 'string' || !conditions.types.startsWith('./'))
  ) {
    failures.push(`${subpath}: missing "types" pointing at publish dist .d.ts`);
  }
}

if (failures.length > 0) {
  console.error('[validate-publish-exports] failures:\n' + failures.map((f) => `  - ${f}`).join('\n'));
  process.exit(1);
}

console.log('[validate-publish-exports] OK');