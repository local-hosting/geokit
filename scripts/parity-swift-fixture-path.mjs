#!/usr/bin/env node
/**
 * Canonical path to geokit-swift parity-fixtures.json (sibling repo under local-hosting).
 */
import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const geokitRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

export function resolveGeokitSwiftParityFixturePath() {
  return resolve(geokitRoot, '../waystone-swift/Tests/GeoKitCoreTests/Fixtures/parity-fixtures.json');
}

export function assertGeokitSwiftParityFixturePath() {
  const path = resolveGeokitSwiftParityFixturePath();
  if (!existsSync(path)) {
    throw new Error(
      `geokit-swift parity fixture missing at ${path} (checkout local-hosting/waystone-swift as a sibling of geokit)`,
    );
  }
  return path;
}