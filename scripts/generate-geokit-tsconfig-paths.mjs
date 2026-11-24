#!/usr/bin/env node
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const packageJson = JSON.parse(readFileSync(join(repoRoot, 'package.json'), 'utf8'));

const DIST_TO_SRC = [
  { dist: 'src/utils/geo/dist/esm/', src: 'src/utils/geo/src/' },
  { dist: 'src/ui/dist/esm/', src: 'src/ui/' },
  { dist: 'src/utils/env/dist/esm/', src: 'src/utils/env/src/' },
  { dist: 'src/service/dist/esm/', src: 'src/service/src/' },
  { dist: 'src/utils/h3/dist/esm/', src: 'src/utils/h3/src/' },
  { dist: 'src/providers/foursquare/dist/esm/', src: 'src/providers/foursquare/' },
  { dist: 'src/utils/crosswalk/dist/esm/', src: 'src/utils/crosswalk/src/' },
];

function distImportToSource(importPath) {
  if (!importPath.endsWith('.js')) return null;
  for (const { dist, src } of DIST_TO_SRC) {
    const prefix = `./${dist}`;
    if (!importPath.startsWith(prefix)) continue;
    const rel = importPath.slice(prefix.length).replace(/\.js$/, '.ts');
    const candidate = `./${src}${rel}`;
    if (existsSync(join(repoRoot, candidate))) return candidate;
  }
  return null;
}

function distImportToTypes(importPath) {
  if (!importPath.endsWith('.js')) return null;
  const typesPath = importPath.replace(/\.js$/, '.d.ts');
  if (existsSync(join(repoRoot, typesPath))) return typesPath;
  return null;
}

function resolveAliasExports(exportsMap) {
  const resolved = structuredClone(exportsMap);
  let changed = true;
  while (changed) {
    changed = false;
    for (const [key, value] of Object.entries(resolved)) {
      if (typeof value !== 'string' || !value.startsWith('./')) continue;
      if (!(value in resolved)) continue;
      const target = resolved[value];
      if (typeof target === 'string') continue;
      resolved[key] = structuredClone(target);
      changed = true;
    }
  }
  return resolved;
}

function resolveExportTarget(entry) {
  if (typeof entry === 'string') {
    const types = distImportToTypes(entry);
    if (types && existsSync(join(repoRoot, types))) return types;
    const source = distImportToSource(entry);
    if (source && existsSync(join(repoRoot, source))) return source;
    return entry.endsWith('.ts') && existsSync(join(repoRoot, entry)) ? entry : null;
  }
  if (entry.types && existsSync(join(repoRoot, entry.types))) return entry.types;
  const runtime = entry.import ?? entry.default;
  if (typeof runtime === 'string') {
    const types = distImportToTypes(runtime);
    if (types && existsSync(join(repoRoot, types))) return types;
    const source = distImportToSource(runtime);
    if (source && existsSync(join(repoRoot, source))) return source;
    if (runtime.endsWith('.ts') && existsSync(join(repoRoot, runtime))) return runtime;
  }
  if (entry.source && existsSync(join(repoRoot, entry.source))) return entry.source;
  return null;
}


function isCrossPackageDistOnly(exportKey) {
  return (
    exportKey.startsWith('./ui/') ||
    exportKey.startsWith('./service/') ||
    exportKey === './ui' ||
    exportKey.startsWith('./core/') ||
    exportKey === './core' ||
    exportKey.startsWith('./utils/') ||
    exportKey === './utils' ||
    exportKey.startsWith('./h3/') ||
    exportKey === './h3' ||
    exportKey.startsWith('./env/') ||
    exportKey === './env' ||
    exportKey.startsWith('./crosswalk') ||
    exportKey === './crosswalk'
  );
}

const paths = {};
for (const [exportKey, entry] of Object.entries(resolveAliasExports(packageJson.exports ?? {}))) {
  if (!exportKey.startsWith('./')) continue;
  const target = resolveExportTarget(entry);
  if (!target) continue;
  const rel = target.replace(/^\.\//, '');
  if (rel.includes('src/providers/') && !rel.includes('/dist/')) continue;
  if (isCrossPackageDistOnly(exportKey) && !rel.includes('/dist/')) continue;
  paths[`@local-hosting/geokit${exportKey.slice(1)}`] = [rel];
}

const providerRoots = [
  ['mapbox', 'src/providers/mapbox/service/index.ts'],
  ['maptiler', 'src/providers/maptiler/service/index.ts'],
  ['google', 'src/providers/google/service/index.ts'],
  ['foursquare', 'src/providers/foursquare/dist/esm/index.d.ts', 'src/providers/foursquare/service/index.ts'],
  [
    'foursquare/foursquare-places',
    'src/providers/foursquare/dist/esm/foursquare-places.d.ts',
    'src/providers/foursquare/util/foursquare-places.ts',
  ],
  ['esri', 'src/providers/esri/service/index.ts'],
  ['here', 'src/providers/here/service/index.ts'],
  ['osm', 'src/providers/osm/service/index.ts'],
];

for (const row of providerRoots) {
  const [subpath, preferred, fallback = preferred] = row;
  const specifier = `@local-hosting/geokit/${subpath}`;
  if (paths[specifier]) continue;
  const rel = existsSync(join(repoRoot, preferred)) ? preferred : fallback;
  if (!rel || !existsSync(join(repoRoot, rel))) continue;
  // Source-only providers are loaded at runtime via dynamic import(moduleId).
  if (!rel.includes('/dist/')) continue;
  paths[specifier] = [rel];
}

const sortedPaths = Object.fromEntries(
  Object.keys(paths).sort((a, b) => b.length - a.length).map((key) => [key, paths[key]]),
);

writeFileSync(
  join(repoRoot, 'config/tsconfig.geokit-imports.json'),
  `${JSON.stringify({ compilerOptions: { baseUrl: '..', paths: sortedPaths } }, null, 2)}\n`,
);
console.log(`[generate-geokit-tsconfig-paths] ${Object.keys(sortedPaths).length} paths`);
