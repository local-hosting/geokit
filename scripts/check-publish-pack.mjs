#!/usr/bin/env node
/**
 * Fail when `npm pack` would ship source, tests, or tooling outside dist trees.
 */
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const FORBIDDEN = [
  /(^|\/)tests?\//i,
  /(^|\/)__tests__\//i,
  /\.test\.(mjs|cjs|js|ts)$/i,
  /(^|\/)src\/[^/]+\/src\//,
  /(^|\/)demo\//i,
  /^config\//i,
  /^scripts\//i,
  /vitest\.config/i,
  /^tsconfig.*\.json$/i,
  /^src\/[^/]+\/README\.md$/i,
];

const ALLOWED_DIST = /^src\/(?:core|crosswalk|env|formats|h3|service|ui|providers\/[^/]+)\/dist\//;

/** In-repo navigation only; not shipped to consumers (dist-only tarball policy). */
const ALLOWED_REPO_DOCS = new Set([
  'src/README.md',
  'src/ui/README.md',
  'src/core/utils/README.md',
]);
const ALLOWED_README_ASSETS = /^docs\/(?:assets\/[^/]+|badges\/[^/]+\.svg)$/;

function main() {
  const result = spawnSync('npm', ['pack', '--dry-run', '--json', '--ignore-scripts'], {
    cwd: root,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
    env: process.env,
  });
  if ((result.status ?? 1) !== 0) {
    console.error(result.stderr ?? result.stdout);
    process.exit(result.status ?? 1);
  }
  const stdout = result.stdout.trim();
  const jsonBlock = stdout.match(/(\[[\s\S]*\]|\{[\s\S]*\})\s*$/);
  if (!jsonBlock) {
    console.error('[check-publish-pack] npm pack --json produced no JSON payload');
    console.error(stdout.slice(0, 500));
    process.exit(1);
  }
  const packed = JSON.parse(jsonBlock[1]);
  let entry = packed;
  if (Array.isArray(packed)) {
    entry = packed[0];
  } else if (packed && typeof packed === 'object') {
    const firstKey = Object.keys(packed)[0];
    entry = firstKey ? packed[firstKey] : packed;
  }
  const files = entry?.files ?? [];
  const bad = [];

  for (const { path: filePath } of files) {
    const normalized = filePath.replace(/^package\//, '');
    if (
      normalized === 'package.json' ||
      normalized === 'README.md' ||
      normalized === 'CHANGELOG.md' ||
      normalized === 'LICENSE'
    ) {
      continue;
    }
    if (ALLOWED_REPO_DOCS.has(normalized)) {
      continue;
    }
    if (ALLOWED_README_ASSETS.test(normalized)) {
      continue;
    }
    if (FORBIDDEN.some((re) => re.test(normalized))) {
      bad.push({ filePath: normalized, reason: 'forbidden pattern' });
      continue;
    }
    if (!ALLOWED_DIST.test(normalized)) {
      bad.push({ filePath: normalized, reason: 'outside dist allowlist' });
    }
  }

  if (bad.length > 0) {
    console.error('[check-publish-pack] npm pack would include non-dist artifacts:\n');
    for (const { filePath, reason } of bad.slice(0, 40)) {
      console.error(`  ${filePath} (${reason})`);
    }
    if (bad.length > 40) {
      console.error(`  … and ${bad.length - 40} more`);
    }
    process.exit(1);
  }

  console.log(`[check-publish-pack] ok (${files.length} files, dist-only)`);
}

main();