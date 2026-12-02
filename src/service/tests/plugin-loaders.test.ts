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
  it('dynamic-imports providers via package exports (not unpublished relative sources)', () => {
    expect(pluginLoadersSource).toContain("@local-hosting/geokit/maptiler");
    expect(pluginLoadersSource).toContain("@local-hosting/geokit/mapbox");
    expect(pluginLoadersSource).toContain("@local-hosting/geokit/foursquare");
    expect(pluginLoadersSource).toContain("@local-hosting/geokit/google");
    expect(pluginLoadersSource).toContain('@vite-ignore');
    expect(pluginLoadersSource).not.toContain('../../providers/');
  });

  it('built dist keeps package exports for optional providers (npm pack omits their source)', () => {
    expect(existsSync(pluginLoadersDistEsm)).toBe(true);
    const dist = readFileSync(pluginLoadersDistEsm, 'utf8');
    expect(dist).toContain('@local-hosting/geokit/maptiler');
    expect(dist).toContain('@vite-ignore');
    expect(dist).not.toContain('../../providers/maptiler');
    expect(dist).not.toContain('../../providers/mapbox');
    expect(dist).not.toContain('../../providers/google');
  });
});
