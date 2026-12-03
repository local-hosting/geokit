import { describe, expect, it } from 'vitest';
import {
  clampTimelineIndex,
  timelinePlaybackTick,
  timelineStepIndex,
} from '../../utils/timeline';

describe('timeline playback', () => {
  it('clamps and steps timeline indexes', () => {
    expect(clampTimelineIndex(-2, 10)).toBe(0);
    expect(clampTimelineIndex(20, 10)).toBe(9);
    expect(timelineStepIndex(4, -2, 10)).toBe(2);
  });

  it('reports the end after reaching the final item', () => {
    expect(timelinePlaybackTick(7, 4, 10)).toEqual({
      dayIndex: 9,
      reachedEnd: true,
    });
  });

  it('handles empty timelines safely', () => {
    expect(timelinePlaybackTick(0, 1, 0)).toEqual({
      dayIndex: 0,
      reachedEnd: true,
    });
  });
});
