import { describe, expect, it } from 'vitest';
import {
  validateWayfindingRequest,
  WayfindingCapabilityError,
} from '../src/wayfinding';

describe('wayfinding contracts', () => {
  it('accepts valid provider-neutral waypoints', () => {
    expect(() => validateWayfindingRequest({
      waypoints: [[-85.5, 37.5], [-71.1, 42.3]],
      mode: 'driving',
    })).not.toThrow();
  });

  it('rejects insufficient or out-of-bounds waypoints', () => {
    expect(() => validateWayfindingRequest({
      waypoints: [[-85.5, 37.5]],
      mode: 'walking',
    })).toThrow(WayfindingCapabilityError);
    expect(() => validateWayfindingRequest({
      waypoints: [[-181, 37.5], [-71.1, 42.3]],
      mode: 'cycling',
    })).toThrow(WayfindingCapabilityError);
  });
});
