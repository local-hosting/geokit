import { describe, expect, it } from 'vitest';
import { shouldSilenceStyleLoadPoll } from '../../../components/elements/map/style/style-load-poll-guard';
import { waitForMapStyleReady } from '../../../components/elements/map/lifecycle/map-freeze';

describe('shouldSilenceStyleLoadPoll', () => {
  it('aborts when the map instance is gone', () => {
    expect(shouldSilenceStyleLoadPoll({ hasMap: false, isFrozen: false })).toBe(true);
  });

  it('aborts when the element is frozen', () => {
    expect(shouldSilenceStyleLoadPoll({ hasMap: true, isFrozen: true })).toBe(true);
  });

  it('continues waiting while the map is live and unfrozen', () => {
    expect(shouldSilenceStyleLoadPoll({ hasMap: true, isFrozen: false })).toBe(false);
  });
});

describe('waitForMapStyleReady', () => {
  it('uses style.load events instead of polling', async () => {
    const handlers = new Map<string, () => void>();
    const map = {
      isStyleLoaded: () => false,
      on: (event: string, handler: () => void) => handlers.set(event, handler),
      off: (event: string, handler: () => void) => {
        if (handlers.get(event) === handler) handlers.delete(event);
      },
    };

    const ready = waitForMapStyleReady(map, 100);
    handlers.get('style.load')?.();
    await expect(ready).resolves.toBe(true);
  });

  it('returns immediately when style is already loaded', async () => {
    await expect(waitForMapStyleReady({
      isStyleLoaded: () => true,
    }, 100)).resolves.toBe(true);
  });

  it('returns false after a bounded timeout', async () => {
    await expect(waitForMapStyleReady({
      isStyleLoaded: () => false,
      on: () => {},
      off: () => {},
    }, 5)).resolves.toBe(false);
  });
});