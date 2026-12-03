#!/usr/bin/env node
/**
 * Canonical path to geokit-swift parity-fixtures.json (sibling repo under local-hosting).
 */
import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const waystoneRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

export function resolveWaystoneSwiftParityFixturePath() {
  return resolve(waystoneRoot, '../geokit-swift/Tests/GeoKitCoreTests/Fixtures/parity-fixtures.json');
}

export function assertWaystoneSwiftParityFixturePath() {
  const path = resolveWaystoneSwiftParityFixturePath();
  if (!existsSync(path)) {
    throw new Error(
      `geokit-swift parity fixture missing at ${path} (checkout local-hosting/geokit-swift as a sibling of waystone)`,
    );
  }
  return path;
}