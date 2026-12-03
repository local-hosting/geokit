/**
 * Shared MapLibre choropleth fill paint — includes fill-antialias for earcut folds.
 */
import { type FillAntialiasMap, type FillAntialiasOptions } from '../map-surface/fill-antialias';
export type ChoroplethFillPaintInput = {
    'fill-color': unknown;
    'fill-opacity': unknown;
    'fill-outline-color'?: unknown;
};
export type ChoroplethFillPaint = ChoroplethFillPaintInput & {
    'fill-antialias': boolean;
};
/** Product default for flat maps and demos — avoids visible earcut triangle edges. */
export declare const FLAT_CHOROPLETH_FILL_ANTIALIAS_OPTIONS: FillAntialiasOptions;
/**
 * Build fill-layer paint for GeoJSON / vector choropleths.
 * Always sets fill-antialias from map pitch, terrain, and caller options.
 */
export declare function buildChoroplethFillPaint(map: FillAntialiasMap, paint: ChoroplethFillPaintInput, antialiasOptions?: FillAntialiasOptions): ChoroplethFillPaint;
export type { FillAntialiasMap, FillAntialiasOptions } from '../map-surface/fill-antialias';
