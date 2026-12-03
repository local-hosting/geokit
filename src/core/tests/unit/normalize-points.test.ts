import { describe, expect, it } from 'vitest';
import {
  normalizePointGeoJson,
  parseGeoJsonText,
} from '../../utils/geojson';

describe('point GeoJSON normalization', () => {
  it('normalizes point features and promotes stable IDs', () => {
    const normalized = normalizePointGeoJson({
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          id: 'feature-1',
          properties: { slug: 'aquarium', markerColor: 'not-used', color: '#123456' },
          geometry: { type: 'Point', coordinates: [-85.5, 37.5] },
        },
      ],
    });

    expect(normalized.features).toHaveLength(1);
    expect(normalized.features[0]?.id).toBe('aquarium');
    expect(normalized.features[0]?.properties).toMatchObject({
      placeId: 'aquarium',
      _color: '#123456',
    });
  });

  it('rejects invalid coordinates and duplicate arbitrary features', () => {
    const normalized = normalizePointGeoJson({
      type: 'FeatureCollection',
      features: [
        { type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates: [-181, 0] } },
        { type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates: [-85, 91] } },
      ],
    });
    expect(normalized.features).toEqual([]);
  });

  it('parses only recognized GeoJSON values', () => {
    expect(parseGeoJsonText('{"type":"Point","coordinates":[-85,38]}')).toMatchObject({
      type: 'Point',
    });
    expect(parseGeoJsonText('{"hello":"world"}')).toBeNull();
    expect(parseGeoJsonText('{broken')).toBeNull();
  });
});
