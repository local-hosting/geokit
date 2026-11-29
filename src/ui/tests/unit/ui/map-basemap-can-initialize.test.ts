import { describe, expect, it } from 'vitest';

import {
  mapBasemapCanInitialize,
  resolveMapBasemap,
} from '../../../components/organisms/map/style/resolve-map-basemap';

describe('mapBasemapCanInitialize', () => {
  it('allows maptiler when api key is resolved', () => {
    expect(
      mapBasemapCanInitialize(
        resolveMapBasemap({
          apiKeyHint: 'key',
          maptilerRegistryKey: 'fallback',
        }),
      ),
    ).toBe(true);
  });

  it('allows mapbox when access token is resolved', () => {
    expect(
      mapBasemapCanInitialize(
        resolveMapBasemap({
          providerHint: 'mapbox',
          accessTokenHint: 'pk.test',
        }),
      ),
    ).toBe(true);
  });

  it('allows init when bootstrap set a default UI provider and provider is unknown', () => {
    expect(
      mapBasemapCanInitialize(
        resolveMapBasemap({
          providerHint: null,
          apiKeyHint: null,
          accessTokenHint: null,
        }),
        { hasDefaultUiProvider: true },
      ),
    ).toBe(true);
  });

  it('defers when mapbox is chosen but token and style-url are missing', () => {
    expect(
      mapBasemapCanInitialize(
        resolveMapBasemap({
          providerHint: 'mapbox',
        }),
      ),
    ).toBe(false);
    expect(
      mapBasemapCanInitialize(
        resolveMapBasemap({
          providerHint: 'mapbox',
        }),
        { styleUrl: 'mapbox://styles/example/light' },
      ),
    ).toBe(true);
  });
});

describe('resolveMapBasemap (collection parity)', () => {
  it('prefers mapbox when registry has a token and child has no provider', () => {
    expect(
      resolveMapBasemap({
        maptilerRegistryKey: 'mt-key',
        mapboxRegistryToken: 'pk.test',
      }),
    ).toMatchObject({
      providerName: 'mapbox',
      accessToken: 'pk.test',
    });
  });
});