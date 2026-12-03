import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const pluginLoadersSource = readFileSync(
  resolve(import.meta.dirname, '../src/plugin-loaders.js'),
  'utf8',
);

const pluginLoadersDistEsm = resolve(
  import.meta.dirname,
  '../dist/esm/plugin-loaders.js',
);

describe('plugin-loaders', () => {
  it('imports providers via package exports (not unpublished source relatives)', () => {
    expect(pluginLoadersSource).toContain("@local-hosting/waystone/maptiler");
    expect(pluginLoadersSource).toContain("@local-hosting/waystone/mapbox");
    expect(pluginLoadersSource).toContain("@local-hosting/waystone/foursquare");
    expect(pluginLoadersSource).toContain("@local-hosting/waystone/google");
    expect(pluginLoadersSource).not.toContain('../../providers/');
  });

  it('built dist rewrites to publishable provider dist paths', () => {
    expect(existsSync(pluginLoadersDistEsm)).toBe(true);
    const dist = readFileSync(pluginLoadersDistEsm, 'utf8');
    expect(dist).toMatch(/providers\/maptiler\/dist\//);
    expect(dist).toMatch(/providers\/mapbox\/dist\//);
    expect(dist).toMatch(/providers\/foursquare\/dist\//);
    expect(dist).toMatch(/providers\/google\/dist\//);
    expect(dist).not.toContain('../../providers/maptiler/src/');
    expect(dist).not.toContain('@local-hosting/waystone/maptiler');
  });
});
