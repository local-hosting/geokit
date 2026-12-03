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

// Polyfill requestIdleCallback for Safari (unsupported natively).
// Must run before MapTiler SDK is evaluated — it calls requestIdleCallback unconditionally.
if (typeof globalThis.requestIdleCallback === 'undefined') {
  (globalThis as unknown as Record<string, unknown>).requestIdleCallback = (
    cb: IdleRequestCallback,
    opts?: IdleRequestOptions
  ): number => {
    const start = Date.now();
    return setTimeout(
      () => {
        cb({
          didTimeout: false,
          timeRemaining: () => Math.max(0, 50 - (Date.now() - start)),
        });
      },
      opts?.timeout ? 1 : 1
    ) as unknown as number;
  };
  (globalThis as unknown as Record<string, unknown>).cancelIdleCallback = (id: number): void => {
    clearTimeout(id);
  };
}

// Re-export UI provider types + registry only (implementations load on demand)
export * from './providers/types';
export * from './providers/registry';

// Re-export map chrome controls used at startup (nav + terrain + buildings)
export { NavigationControlElement } from './components/controls/navigation-control';
export { TerrainControlElement } from './components/controls/terrain-control';
export { BuildingsControlElement } from './components/controls/buildings-control';

// Re-export element classes needed at startup (map only)
export { MapElement } from './components/elements/map/map';
export { parseUrlHashState } from './components/elements/map/surface/map-url-sync';

// Re-export only the lightweight utilities needed at startup.
// Heavy modules (layer-styles ~312 KB, feature-state-hover) are excluded;
// import them from their dedicated entry points:
//   import { ... } from '@local-hosting/waystone/ui/layer-styles';
export * from './utils/map-utils';
export * from './utils/map-terrain-disable';
export * from './utils/layer-stack';
export * from './utils/geojson-source-options';
export * from './utils/fill-antialias';
export * from './utils/theme';
export * from './utils/logger';
export { getFeatureId } from '@local-hosting/waystone/core/geojson';
