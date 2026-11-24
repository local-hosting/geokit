import { describe, it, expect } from 'vitest';
import '../../../components/atoms/point/point';
import {
  GK_MARKER_TAG,
  GK_POINT_TAG,
  GK_MARKER_TAGS,
} from '../../../components/atoms/point/marker-element-tags';

describe('marker element tags', () => {
  it('exposes canonical gk-marker and legacy gk-point alias list', () => {
    expect(GK_MARKER_TAG).toBe('gk-marker');
    expect(GK_POINT_TAG).toBe('gk-point');
    expect(GK_MARKER_TAGS).toEqual(['gk-marker', 'gk-point']);
  });

  it('uses distinct constructors for gk-marker and legacy gk-point', () => {
    const marker = customElements.get(GK_MARKER_TAG);
    const point = customElements.get(GK_POINT_TAG);
    expect(marker).toBeDefined();
    expect(point).toBeDefined();
    expect(point).not.toBe(marker);
    expect(Object.getPrototypeOf(point!.prototype)).toBe(marker!.prototype);
  });
});