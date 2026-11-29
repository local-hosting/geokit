#!/usr/bin/env node
import assert from 'node:assert/strict';
import { fixMisplacedRequirePath, stripPublishExports } from '../strip-publish-exports.mjs';

const repoRoot = new URL('../..', import.meta.url).pathname;

const { exports } = stripPublishExports(
  {
    './ui': {
      source: './src/ui/src/index.ts',
      development: './src/ui/src/index.ts',
      types: './src/ui/dist/esm/index.d.ts',
      import: './src/ui/dist/esm/index.js',
      default: './src/ui/dist/esm/index.js',
    },
    './core/bounds': {
      source: './src/core/src/utils/bounds/index.ts',
      types: './src/core/dist/esm/utils/bounds/index.d.ts',
      import: './src/core/dist/esm/utils/bounds/index.js',
      default: './src/core/dist/esm/utils/bounds/index.js',
    },
    './crosswalk': {
      source: './src/crosswalk/src/index.ts',
      development: './src/crosswalk/src/index.ts',
      import: './src/crosswalk/dist/esm/src/index.js',
      default: './src/crosswalk/dist/esm/src/index.js',
    },
  },
  repoRoot,
);

assert.equal(exports['./ui'].source, undefined);
assert.equal(exports['./ui'].development, './src/ui/dist/esm/index.js');
assert.equal(exports['./core/bounds'].source, undefined);
assert.equal(exports['./crosswalk'].development, './src/crosswalk/dist/esm/src/index.js');
assert.equal(
  fixMisplacedRequirePath('./src/core/dist/esm/utils/buffer/buffer-point.cjs'),
  './src/core/dist/cjs/utils/buffer/buffer-point.cjs',
);

console.log('strip-publish-exports.smoke: ok');