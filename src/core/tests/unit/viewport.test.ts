import { describe, expect, it } from 'vitest';
import type { FeatureCollection, Point } from 'geojson';
import {
  longitudeInViewport,
  pointsInViewport,
  readViewportBounds,
} from '../../utils/viewport';

describe('viewport', () => {
  it('normalizes plain and nested viewport bounds', () => {
    expect(readViewportBounds({
      west: -86,
      south: 37,
      east: -85,
      north: 38,
    })).toEqual({ west: -86, south: 37, east: -85, north: 38 });

    expect(readViewportBounds({
      bounds: {
        getWest: () => -86,
        getSouth: () => 37,
        getEast: () => -85,
        getNorth: () => 38,
      },
    })).toEqual({ west: -86, south: 37, east: -85, north: 38 });
  });

  it('handles antimeridian longitude bounds', () => {
    expect(longitudeInViewport(179, 170, -170)).toBe(true);
    expect(longitudeInViewport(-179, 170, -170)).toBe(true);
    expect(longitudeInViewport(0, 170, -170)).toBe(false);
  });

  it('filters points to viewport bounds', () => {
    const collection: FeatureCollection<Point> = {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: { type: 'Point', coordinates: [-85.5, 37.5] },
          properties: { name: 'inside' },
        },
        {
          type: 'Feature',
          geometry: { type: 'Point', coordinates: [-84, 37.5] },
          properties: { name: 'outside' },
        },
      ],
    };

    expect(pointsInViewport(collection, {
      west: -86,
      south: 37,
      east: -85,
      north: 38,
    }).map((feature) => feature.properties?.name)).toEqual(['inside']);
  });
});
