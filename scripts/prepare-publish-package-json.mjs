#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { stripPublishExports } from './strip-publish-exports.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const path = join(root, 'package.json');
const pkg = JSON.parse(readFileSync(path, 'utf8'));

for (const section of ['dependencies', 'optionalDependencies', 'peerDependencies']) {
  const block = pkg[section];
  if (!block || typeof block !== 'object') continue;
  for (const [name, spec] of Object.entries(block)) {
    if (
      typeof spec === 'string' &&
      (spec.startsWith('link:') || spec.startsWith('portal:'))
    ) {
      delete block[name];
    }
  }
}

for (const section of ['dependencies', 'optionalDependencies']) {
  const block = pkg[section];
  if (!block || typeof block !== 'object') continue;
  for (const [name, spec] of Object.entries(block)) {
    if (!name.startsWith('@types/')) continue;
    pkg.devDependencies ??= {};
    if (pkg.devDependencies[name] === undefined) {
      pkg.devDependencies[name] = spec;
    }
    delete block[name];
    console.log(`[prepare-publish-package-json] moved ${name} to devDependencies for publish`);
  }
}

if (!pkg.dependencies?.['h3-js']) {
  throw new Error('prepare-publish-package-json: h3-js must be in dependencies');
}

if (pkg.exports) {
  const { exports, changed } = stripPublishExports(pkg.exports, root);
  pkg.exports = exports;
  if (changed > 0) {
    console.log(`[prepare-publish-package-json] stripped ${changed} monorepo-only export condition(s)`);
  }
}

writeFileSync(path, `${JSON.stringify(pkg, null, 2)}\n`);
console.log('[prepare-publish-package-json] stripped link:/portal: dependencies');
