import { removeEphemeralGkH3LayersFromMap } from './remove-ephemeral-gk-h3-map-layers';
type MapForPrune = Parameters<typeof removeEphemeralGkH3LayersFromMap>[0];
/**
 * Remove stale `gk-h3` MapLibre layers and ask connected `gk-h3` elements to repaint.
 */
export declare function refreshGkH3ScopeLayersInMapHost(mapHost: HTMLElement | null | undefined, map?: MapForPrune): void;
export {};
