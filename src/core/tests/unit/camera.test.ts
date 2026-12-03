import { describe, expect, it, vi } from 'vitest';
import {
  applyMapCamera,
  isMapViewDirty,
  isSameMapCamera,
  parseMapCameraHash,
  readMapCamera,
  serializeMapCameraHash,
  type MapCamera,
} from '../../utils/camera';

describe('map camera', () => {
  it('reads a live camera', () => {
    const camera = readMapCamera({
      getCenter: () => ({ lng: -85.5, lat: 37.2 }),
      getZoom: () => 8,
      getPitch: () => 23,
      getBearing: () => 42,
    }, 123);

    expect(camera).toEqual({
      center: [-85.5, 37.2],
      zoom: 8,
      pitch: 23,
      bearing: 42,
      at: 123,
    });
  });

  it('applies an eased camera and falls back to jump', () => {
    const eased = vi.fn();
    const jumped = vi.fn();
    const camera: MapCamera = {
      center: [-85, 38],
      zoom: 7,
      pitch: 20,
      bearing: 10,
    };

    applyMapCamera({ easeTo: eased, jumpTo: jumped }, camera);
    expect(eased).toHaveBeenCalledOnce();
    expect(jumped).not.toHaveBeenCalled();

    applyMapCamera({ jumpTo: jumped }, camera, { immediate: true });
    expect(jumped).toHaveBeenCalledOnce();
  });

  it('compares camera state without timestamps', () => {
    const a: MapCamera = { center: [-85, 38], zoom: 7, pitch: 20, bearing: 10, at: 1 };
    const b: MapCamera = { center: [-85, 38], zoom: 7, pitch: 20, bearing: 10, at: 999 };
    expect(isSameMapCamera(a, b)).toBe(true);
    expect(isMapViewDirty(a, b)).toBe(false);
    expect(isMapViewDirty({ ...b, zoom: 8 }, b)).toBe(true);
  });

  it('round-trips a validated URL camera hash', () => {
    const camera: MapCamera = {
      center: [-85.96812, 37.59776],
      zoom: 6.81,
      pitch: 23.1,
      bearing: 42.7,
    };
    const hash = serializeMapCameraHash(camera);
    expect(hash).toBe('#map=6.81/37.59776/-85.96812/23.1/42.7');
    expect(parseMapCameraHash(hash ?? '')).toEqual(camera);
  });

  it('rejects malformed URL camera hashes', () => {
    expect(parseMapCameraHash('#map=broken')).toBeNull();
    expect(parseMapCameraHash('#map=7/91/-85')).toBeNull();
    expect(parseMapCameraHash('#map=7/38/-181')).toBeNull();
  });
});
