#!/usr/bin/env node
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const ui = resolve(import.meta.dirname, '../src/ui');
const catalog = JSON.parse(readFileSync(join(ui, 'core/gk-tag-layers.json'), 'utf8'));

const TAG_TO_DIR = {
  'gk-map': 'components/organisms/map',
  'gk-map-collection': 'components/organisms/map-collection',
  'gk-layer': 'components/organisms/layer',
  'gk-point-layer': 'components/organisms/point-layer',
  'gk-popup': 'components/organisms/popup',
  'gk-marker': 'components/atoms/point',
  'gk-h3': 'components/atoms',
  'gk-isochrone': 'components/atoms/isochrone',
  'gk-polygon': 'components/atoms',
  'gk-polyline': 'components/atoms',
  'gk-control-terrain': 'components/molecules/controls',
  'gk-control-navigation': 'components/molecules/controls',
  'gk-control-scale': 'components/molecules/controls',
  'gk-control-fullscreen': 'components/molecules/controls',
  'gk-control-geolocate': 'components/molecules/controls',
  'gk-control-buildings': 'components/molecules/controls',
  'gk-control-actions': 'components/molecules/controls',
  'gk-control-saved-scope': 'components/molecules/controls',
  'gk-control-layer-toggles': 'components/molecules/controls',
};

let written = 0;
for (const [tag, layer] of Object.entries(catalog.tags)) {
  const dirRel = TAG_TO_DIR[tag];
  if (!dirRel) continue;
  const dir = join(ui, dirRel);
  if (!existsSync(dir)) continue;
  const contractPath = join(dir, 'contract.ts');
  if (existsSync(contractPath)) continue;
  const body = `export const gkContract = {
  atomicLayer: '${layer}',
  gkTag: '${tag}',
} as const
`;
  mkdirSync(dirname(contractPath), { recursive: true });
  writeFileSync(contractPath, body);
  written++;
}
console.log(`[add-gk-contracts] wrote ${written} contract.ts files`);