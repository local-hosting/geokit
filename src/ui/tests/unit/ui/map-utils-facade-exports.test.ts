import { describe, expect, it } from 'vitest';

import {
  refreshGkH3ScopeLayersInMapHost,
  setMapGpuPaused,
} from '../../../core/facades/map-utils';

describe('@local-hosting/geokit/ui/map-utils facade', () => {
  it('exports scope refresh and GPU pause helpers', () => {
    expect(typeof refreshGkH3ScopeLayersInMapHost).toBe('function');
    expect(typeof setMapGpuPaused).toBe('function');
  });
});