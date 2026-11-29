#!/usr/bin/env node
/**
 * Dev install policy: pino-blanc from public GitHub Packages (@westlane scope).
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const yarnrc = readFileSync(join(root, '.yarnrc.yml'), 'utf8');

const PINO_RANGE = '^0.1.7';

assert.equal(
  pkg.devDependencies?.['@westlane/pino-blanc'],
  PINO_RANGE,
  `devDependency @westlane/pino-blanc must be ${PINO_RANGE}`,
);
assert.equal(
  pkg.peerDependencies?.['@westlane/pino-blanc'],
  PINO_RANGE,
  'peerDependency @westlane/pino-blanc must be ^0.1.7',
);

const devSpec = pkg.devDependencies?.['@westlane/pino-blanc'];
assert.ok(
  typeof devSpec === 'string' && /^[\^~]?\d/.test(devSpec),
  'devDependency must be a semver range (GitHub Packages), not github: tarballs',
);
assert.ok(
  !devSpec.startsWith('github:'),
  'devDependency must not use github: protocol when GitHub Packages is canonical',
);

assert.ok(
  yarnrc.includes('\n  westlane:\n'),
  '.yarnrc.yml must declare npmScopes.westlane for @westlane/pino-blanc',
);
assert.ok(
  yarnrc.includes('npm.pkg.github.com'),
  '.yarnrc.yml westlane scope must use GitHub Packages registry',
);

assert.ok(
  !yarnrc.includes('approvedGitRepositories'),
  '.yarnrc.yml must not use approvedGitRepositories for pino (registry install)',
);

console.log('check-pino-blanc-install: ok');