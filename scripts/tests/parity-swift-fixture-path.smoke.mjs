#!/usr/bin/env node
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import {
  assertWaystoneSwiftParityFixturePath,
  resolveWaystoneSwiftParityFixturePath,
} from '../parity-swift-fixture-path.mjs';

const path = resolveWaystoneSwiftParityFixturePath();
assert.match(path, /geokit-swift\/Tests\/GeoKitCoreTests\/Fixtures\/parity-fixtures\.json$/);
assert.ok(existsSync(assertWaystoneSwiftParityFixturePath()));
console.log('parity-swift-fixture-path: ok');