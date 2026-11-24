/** @vitest-environment happy-dom */
import { describe, expect, it, vi } from 'vitest';
import {
  applySharedPointRoundedRectChromePaint,
  sharedPointRoundedBodyLayerId,
} from '../../../components/organisms/layer/_impl/paint/shared-point-rounded-body';
import { sharedPointFloatingBadgePaintExpressions } from '../../../components/organisms/layer/_impl/paint/shared-point-paint';
import { sharedPointSelectionBadgeLayerId } from '../../../components/organisms/layer/_impl/paint/shared-point/layer-ids';

describe('applySharedPointRoundedRectChromePaint with place selection', () => {
  it('does not hide circle selection badges when selection source is a place', () => {
    const pointLayerId = 'canvas-places-point';
    const sourceId = 'canvas-places';
    const setPaintProperty = vi.fn();
    const paint = sharedPointFloatingBadgePaintExpressions({ fallbackColor: '#2dbad2' });
    const map = {
      getLayer: vi.fn((id: string) =>
        [
          sharedPointRoundedBodyLayerId(pointLayerId),
          `${pointLayerId}-badge-icon`,
          sharedPointSelectionBadgeLayerId(pointLayerId),
        ].includes(id)
          ? {}
          : undefined,
      ),
      getSource: vi.fn((id: string) =>
        id === `${sourceId}-selection`
          ? {
              _data: {
                features: [{ properties: { placeId: 'p1', catalogKind: 'place' } }],
              },
            }
          : undefined,
      ),
      setPaintProperty,
    };

    applySharedPointRoundedRectChromePaint(map as never, pointLayerId, {
      ...paint,
      ids: { sourceId, pointLayerId, glowLayerId: 'canvas-places-glow' },
    });

    expect(setPaintProperty).not.toHaveBeenCalledWith(
      sharedPointSelectionBadgeLayerId(pointLayerId),
      'circle-opacity',
      0,
    );
    expect(setPaintProperty).toHaveBeenCalledWith(
      sharedPointRoundedBodyLayerId(pointLayerId),
      'icon-opacity',
      1,
    );
  });
});