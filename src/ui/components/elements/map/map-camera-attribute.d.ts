import type { MapInstance } from '../../../providers/types';
export type MapCameraAttribute = 'lat' | 'lng' | 'zoom' | 'pitch' | 'bearing';
/**
 * Apply a camera attribute on the live map.
 * MapLibre methods read `this` (for example `setCenter` calls `this.jumpTo`).
 */
export declare function applyMapCameraAttribute(map: MapInstance, name: MapCameraAttribute, lat: string | null, lng: string | null, value: string | null): void;
