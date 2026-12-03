/**
 * Generic Layer Styling Utilities
 *
 * Zoom-based interpolation expressions and layer creation patterns for MapLibre.
 * Use these utilities to create consistent, scalable point and glow layers.
 */
import type { MapInstance } from '../../../providers/types';
import { type HoverStateHandlers } from '../../map-surface/feature-state-hover';
import type { SharedPointLayersConfig } from './types';
export declare function createSharedPointLayersWithHover(config: SharedPointLayersConfig & {
    promoteId: string;
}): HoverStateHandlers;
/**
 * Remove glow + point layers created by createGlowPointLayers
 *
 * @param map - Map instance
 * @param layerPrefix - Same prefix used when creating layers
 */
export declare function removeGlowPointLayers(map: MapInstance, layerPrefix: string): void;
/**
 * Update visibility for glow + point layers
 *
 * @param map - Map instance
 * @param layerPrefix - Same prefix used when creating layers
 * @param visible - Whether layers should be visible
 */
export declare function setGlowPointLayersVisibility(map: MapInstance, layerPrefix: string, visible: boolean): void;
/**
 * Update filter for glow + point layers
 *
 * @param map - Map instance
 * @param layerPrefix - Same prefix used when creating layers
 * @param filter - Filter expression (null to remove filter)
 */
export declare function setGlowPointLayersFilter(map: MapInstance, layerPrefix: string, filter: unknown[] | null): void;
