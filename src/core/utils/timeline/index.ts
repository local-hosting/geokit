export type MapTimelineSpeed = 1 | 2 | 4;

export type MapTimelinePlaybackTick = {
  dayIndex: number;
  reachedEnd: boolean;
};

export function clampTimelineIndex(index: number, totalItems: number): number {
  if (!Number.isFinite(totalItems) || totalItems <= 0) return 0;
  if (!Number.isFinite(index)) return 0;
  return Math.max(0, Math.min(totalItems - 1, Math.floor(index)));
}

export function timelinePlaybackTick(
  dayIndex: number,
  speed: MapTimelineSpeed,
  totalDays: number,
): MapTimelinePlaybackTick {
  if (!Number.isFinite(totalDays) || totalDays <= 0) {
    return { dayIndex: 0, reachedEnd: true };
  }
  const max = totalDays - 1;
  if (dayIndex >= max) return { dayIndex: max, reachedEnd: true };
  const next = clampTimelineIndex(dayIndex + speed, totalDays);
  return { dayIndex: next, reachedEnd: next >= max };
}

export function timelineStepIndex(
  dayIndex: number,
  delta: number,
  totalDays: number,
): number {
  return clampTimelineIndex(dayIndex + delta, totalDays);
}
