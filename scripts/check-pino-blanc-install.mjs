#!/usr/bin/env node
/**
 * Dev install policy: pino-blanc from public Git tag (no @westlane registry scope).
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const yarnrc = readFileSync(join(root, '.yarnrc.yml'), 'utf8');

const PINO_GIT = 'github:westlane/pino-blanc#v0.1.7';

assert.equal(
  pkg.devDependencies?.['@westlane/pino-blanc'],
  PINO_GIT,
  `devDependency @westlane/pino-blanc must be ${PINO_GIT}`,
);
assert.equal(
  pkg.peerDependencies?.['@westlane/pino-blanc'],
  '^0.1.7',
  'peerDependency @westlane/pino-blanc must be ^0.1.7',
);

const devSpec = pkg.devDependencies?.['@westlane/pino-blanc'];
assert.ok(
  typeof devSpec === 'string' && devSpec.startsWith('github:'),
  'devDependency must use github: protocol, not npm registry',
);
assert.ok(
  !/^[\^~]?\d/.test(devSpec),
  'devDependency must not be a semver range (avoids GitHub Packages)',
);

assert.ok(
  !yarnrc.includes('\n  westlane:\n'),
  '.yarnrc.yml must not declare npmScopes.westlane (pino resolves from Git)',
);

console.log('check-pino-blanc-install: ok');