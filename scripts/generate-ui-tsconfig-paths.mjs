#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const imports = JSON.parse(readFileSync(join(repoRoot, 'config/tsconfig.geokit-imports.json'), 'utf8'));

const uiSelfPaths = {
  '@local-hosting/geokit/ui': ['src/ui/index.ts'],
  '@local-hosting/geokit/ui/*': ['src/ui/*'],
  '@local-hosting/geokit/ui/config/map-style': ['src/utils/geo/src/config/map-style.ts'],
  '@local-hosting/geokit/ui/config/tile-cdn': ['src/utils/geo/src/config/tile-cdn.ts'],
  '@local-hosting/geokit/core/config/map-style': ['src/utils/geo/src/config/map-style.ts'],
  '@local-hosting/geokit/core/config/tile-cdn': ['src/utils/geo/src/config/tile-cdn.ts'],
  '@local-hosting/geokit/ui/config/maptiler-dev-proxy': ['src/utils/geo/src/config/maptiler-dev-proxy.ts'],
  '@local-hosting/geokit/core/config/maptiler-dev-proxy': ['src/utils/geo/src/config/maptiler-dev-proxy.ts'],
  '@local-hosting/geokit/core/config/geo-proxy': ['src/utils/geo/src/config/geo-proxy.ts'],
};

const importPaths = { ...(imports.compilerOptions?.paths ?? {}) };
for (const key of Object.keys(importPaths)) {
  if (
    key === '@local-hosting/geokit/ui' ||
    (key.startsWith('@local-hosting/geokit/ui/') && !(key in uiSelfPaths))
  ) {
    delete importPaths[key];
  }
}
const mergedPaths = {
  ...importPaths,
  ...uiSelfPaths,
};

writeFileSync(
  join(repoRoot, 'src/ui/config/tsconfig.build.paths.json'),
  `${JSON.stringify({ compilerOptions: { baseUrl: "../../..", paths: mergedPaths } }, null, 2)}\n`,
);
console.log(`[generate-ui-tsconfig-paths] ${Object.keys(mergedPaths).length} paths`);
