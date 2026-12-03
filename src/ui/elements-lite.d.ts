/**
 * UI Core (tree-shakeable, minimal)
 *
 * Exports only the elements and controls needed at startup:
 * MapElement, NavigationControl, providers, and utilities.
 *
 * Heavy / interaction-only elements are excluded to keep the initial
 * bundle lean.  Import them from their dedicated entry points:
 *
 *   import '@local-hosting/waystone/ui/elements-lite/register';
 *   import { PopupElement }         from '@local-hosting/waystone/ui/elements/popup';
 *   import { MapCollectionElement } from '@local-hosting/waystone/ui/elements/map-collection';
 *   await import('@local-hosting/waystone/ui/elements/isochrone');
 */
export * from './providers/types';
export * from './providers/registry';
export { NavigationControlElement } from './components/controls/navigation-control';
export { TerrainControlElement } from './components/controls/terrain-control';
export { BuildingsControlElement } from './components/controls/buildings-control';
export { MapElement } from './components/elements/map/map';
export { parseUrlHashState } from './components/elements/map/surface/map-url-sync';
export * from './utils/map-utils';
export * from './utils/map-terrain-disable';
export * from './utils/layer-stack';
export * from './utils/geojson-source-options';
export * from './utils/fill-antialias';
export * from './utils/theme';
export * from './utils/logger';
export { getFeatureId } from '@local-hosting/waystone/core/geojson';
