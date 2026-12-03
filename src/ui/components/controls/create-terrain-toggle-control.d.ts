import { type MapAttributeToggleControl, type MapAttributeToggleControlOptions } from './create-map-attribute-toggle-control';
export type TerrainToggleControlOptions = Pick<MapAttributeToggleControlOptions, 'getMapElement' | 'onChange'> & {
    /** Accessible name for the button. */
    label?: string;
};
export type TerrainToggleControl = MapAttributeToggleControl;
/**
 * Fallback IControl (Mapbox / MapLibre) matching MapTiler terrain button DOM:
 * `maplibregl-ctrl-group` + `maplibregl-ctrl-terrain` + `maplibregl-ctrl-icon`.
 */
export declare function createTerrainToggleControl(options: TerrainToggleControlOptions): TerrainToggleControl;
