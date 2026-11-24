#!/usr/bin/env node
/**
 * Report root export keys by scope (utils/ui/service/core legacy).
 */
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const exportsMap = JSON.parse(readFileSync(join(repoRoot, 'package.json'), 'utf8')).exports ?? {};

const buckets = { utils: 0, ui: 0, service: 0, legacy: 0, providers: 0, other: 0 };
for (const key of Object.keys(exportsMap)) {
  if (key.startsWith('./utils')) buckets.utils++;
  else if (key.startsWith('./ui')) buckets.ui++;
  else if (key.startsWith('./service')) buckets.service++;
  else if (
    key.startsWith('./core') ||
    key.startsWith('./h3') ||
    key.startsWith('./env') ||
    key.startsWith('./crosswalk') ||
    key.startsWith('./formats')
  )
    buckets.legacy++;
  else if (/^\.\/(foursquare|mapbox|maptiler|google|here|osm|esri)/.test(key)) buckets.providers++;
  else buckets.other++;
}

console.log('[inventory-package-exports]', buckets, 'total', Object.keys(exportsMap).length);