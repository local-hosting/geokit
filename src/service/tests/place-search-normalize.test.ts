import { describe, expect, it } from 'vitest';
import {
  normalizePlaceSearchResults,
  placeSearchIdentity,
} from '../src/place-search-normalize';

describe('place search normalization', () => {
  it('deduplicates stable place identities and preserves provider provenance', () => {
    const results = normalizePlaceSearchResults([
      {
        id: 'place-1',
        name: 'Aquarium',
        location: [-85.5, 37.5],
        distance: 300,
      },
      {
        id: 'place-1',
        name: 'Aquarium',
        location: [-85.5, 37.5],
        distance: 100,
      },
    ], 'maptiler');

    expect(results).toHaveLength(1);
    expect(results[0]).toMatchObject({
      identity: 'place-1',
      providerName: 'maptiler',
      distance: 100,
    });
  });

  it('builds a coordinate identity when provider IDs are missing', () => {
    expect(placeSearchIdentity({
      id: '',
      name: 'Aquarium',
      location: [-85.5, 37.5],
    })).toContain('aquarium');
  });
});
