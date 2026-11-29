#!/usr/bin/env node
/**
 * Dev install policy: @local-hosting/logger from public npmjs (not @westlane GitHub Packages).
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const yarnrc = readFileSync(join(root, '.yarnrc.yml'), 'utf8');

const LOGGER_RANGE = '^0.1.10';

assert.equal(
  pkg.devDependencies?.['@local-hosting/logger'],
  LOGGER_RANGE,
  `devDependency @local-hosting/logger must be ${LOGGER_RANGE}`,
);
assert.equal(
  pkg.peerDependencies?.['@local-hosting/logger'],
  LOGGER_RANGE,
  'peerDependency @local-hosting/logger must be ^0.1.10',
);

const devSpec = pkg.devDependencies?.['@local-hosting/logger'];
assert.ok(
  typeof devSpec === 'string' && /^[\^~]?\d/.test(devSpec),
  'devDependency must be a semver range (npmjs), not github: tarballs',
);
assert.ok(!devSpec.startsWith('github:'), 'devDependency must not use github: protocol');

assert.ok(
  !yarnrc.includes('\n  westlane:\n'),
  '.yarnrc.yml must not declare npmScopes.westlane (logger is @local-hosting on npmjs)',
);
assert.ok(
  !yarnrc.includes('\n  local-hosting:\n'),
  '.yarnrc.yml must not scope all @local-hosting to GitHub Packages (logger is on npmjs)',
);
assert.equal(
  pkg.resolutions?.['@local-hosting/logger'],
  `npm:${LOGGER_RANGE}`,
  'resolutions must pin @local-hosting/logger to public npmjs',
);

console.log('check-logger-install: ok');