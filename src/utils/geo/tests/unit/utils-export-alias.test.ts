import { describe, expect, it } from 'vitest';
import { haversineMeters } from '@local-hosting/geokit/utils/distance';
import { isSameOriginGeoProxyPath } from '@local-hosting/geokit/utils/config/geo-proxy';

describe('utils export aliases', () => {
  it('resolves utils/distance', () => {
    expect(haversineMeters([0, 0])([0, 1])).toBeGreaterThan(0);
  });

  it('resolves utils/config/geo-proxy', () => {
    expect(isSameOriginGeoProxyPath('/__geo/tiles')).toBe(true);
  });
});