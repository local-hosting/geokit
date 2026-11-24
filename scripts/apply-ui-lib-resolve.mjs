#!/usr/bin/env node
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const UI = join(ROOT, 'src/ui');
const map = JSON.parse(readFileSync(join(ROOT, 'scripts/ui-lib-resolve-map.json'), 'utf8'));
Object.assign(map, {
  'layer-styles': './components/organisms/layer/_impl/layers/styles/index.ts',
  'preserve-custom-style-overlays':
    './components/organisms/map/style/preserve-custom-style-overlays.ts',
  'lazy-choropleth-controller':
    './components/organisms/layer/_impl/choropleth/lazy-choropleth-controller.ts',
  'gk-h3-map-camera-scope': './core/map-view-scope/gk-h3-map-camera-scope.ts',
});

function relImport(fromFile, targetRel) {
  const abs = join(UI, targetRel.replace(/^\.\//, ''));
  let rel = relative(dirname(fromFile), abs).replace(/\\/g, '/');
  if (!rel.startsWith('.')) rel = `./${rel}`;
  return rel.replace(/\.ts$/, '');
}

function walkTs(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name === 'dist') continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walkTs(p, out);
    else if (/\.tsx?$/.test(name)) out.push(p);
  }
  return out;
}

let files = 0;
for (const file of walkTs(UI)) {
  let text = readFileSync(file, 'utf8');
  const orig = text;
  for (const [shim, target] of Object.entries(map)) {
    const rel = relImport(file, target);
    text = text.replaceAll(`from '../../../lib/${shim}'`, `from '${rel}'`);
    text = text.replaceAll(`from '../../../lib/${shim}.js'`, `from '${rel}'`);
    text = text.replaceAll(`from '../../lib/${shim}'`, `from '${rel}'`);
    text = text.replaceAll(`from '../lib/${shim}'`, `from '${rel}'`);
    text = text.replaceAll(`from './lib/${shim}'`, `from '${rel}'`);
    text = text.replaceAll(`import('../lib/${shim}')`, `import('${rel}')`);
    text = text.replaceAll(`vi.mock('../../../lib/${shim}'`, `vi.mock('${rel}'`);
    text = text.replaceAll(`vi.mock('../../../lib/${shim}.js'`, `vi.mock('${rel}'`);
  }
  if (text !== orig) {
    writeFileSync(file, text);
    files++;
  }
}

/** Public export sources must live under facades/, not _impl. */
const exportKeyToFile = {
  'shared-points/paint': './core/facades/shared-points-paint.ts',
  'layer-styles': './core/facades/layer-styles.ts',
  'layer-stack': './core/facades/layer-stack.ts',
  'map-events': './core/facades/map-events.ts',
  'map-utils': './core/facades/map-utils.ts',
  'preserve-custom-style-overlays': map['preserve-custom-style-overlays'],
  'sync-gk-map-child-attributes': map['sync-gk-map-child-attributes'],
  'gk-h3-scope-paint': map['gk-h3-scope-paint'],
  'gk-h3-map-camera-scope': map['gk-h3-map-camera-scope'],
  'map-navigation-limit-logging': map['map-navigation-limit-logging'],
  'shared-point-map-orchestrator': './core/facades/shared-point-map-orchestrator.ts',
  'shared-point-controller': './core/facades/shared-point-controller.ts',
};

function isUiPackageJson(pkgPath) {
  return pkgPath.replace(/\\/g, '/').endsWith('src/ui/package.json');
}

/** Root geokit exports are under `./src/ui/…`; ui workspace exports are relative to `src/ui/`. */
function patchExportSource(pkgPath, entry, targetRel) {
  const rel = targetRel.replace(/^\.\//, '');
  entry.source = isUiPackageJson(pkgPath) ? `./${rel}` : `./src/ui/${rel}`;
}

function patchPkg(pkgPath, keyPrefix) {
  const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
  let n = 0;
  for (const [exportKey, entry] of Object.entries(pkg.exports ?? {})) {
    if (typeof entry !== 'object' || !entry.source) continue;
    const tail = exportKey.replace(keyPrefix, '');
    if (exportKeyToFile[tail]) {
      patchExportSource(pkgPath, entry, exportKeyToFile[tail]);
      n++;
      continue;
    }
    const lib = entry.source.match(/lib\/([^/]+)\.ts$/)?.[1];
    if (lib && map[lib]) {
      patchExportSource(pkgPath, entry, map[lib]);
      n++;
    }
    const bogus = entry.source.match(/^\.\/src\/utils\/([^/]+)\.ts$/);
    if (bogus && map[bogus[1]]) {
      patchExportSource(pkgPath, entry, map[bogus[1]]);
      n++;
    }
    const bogusPaint = entry.source.match(/^\.\/src\/utils\/paint\/([^/]+)\.ts$/);
    if (bogusPaint && map[bogusPaint[1].replace(/\.ts$/, '').replace(/shared-point-paint/, 'shared-point-paint')]) {
      patchExportSource(pkgPath, entry, map['shared-point-paint']);
      n++;
    }
  }
  writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`);
  return n;
}

const nRoot = patchPkg(join(ROOT, 'package.json'), './ui/');
const nUi = patchPkg(join(UI, 'package.json'), './');

writeFileSync(join(ROOT, 'scripts/ui-lib-resolve-map.json'), `${JSON.stringify(map, null, 2)}\n`);

console.log(`[apply-ui-lib-resolve] importFiles=${files} rootExports=${nRoot} uiExports=${nUi}`);