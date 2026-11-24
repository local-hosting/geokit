import { describe, expect, it } from 'vitest';

import {
  coreGkH3PaintForTheme,
  gkH3ScopeInnerStrokeColor,
  gkH3ScopeOuterStrokeColor,
  outerRegionGkH3PaintForTheme,
} from '../../../components/organisms/map/gk-h3-scope-paint';

describe('gk-h3-scope-paint', () => {
  it('uses orange for saved committed scope (not locker accent)', () => {
    const core = coreGkH3PaintForTheme('light', '#8e44ad');
    expect(core.color).toBe('#fb923c');
    expect(core.strokeColor).toBe(gkH3ScopeInnerStrokeColor('#ea580c'));
    expect(core.opacity).toBeGreaterThan(0);
    expect(core.strokeWidth).toBe(0);
    const outer = outerRegionGkH3PaintForTheme('light', '#8e44ad');
    expect(outer.color).toBe('#fb923c');
    expect(outer.strokeColor).toBe(gkH3ScopeOuterStrokeColor('#ea580c'));
    expect(outer.opacity).toBeLessThan(core.opacity);
    expect(outer.strokeWidth).toBeGreaterThan(0);
  });
});