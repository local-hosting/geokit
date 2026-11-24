/**
 * UI Components and Providers
 *
 * Main entry point for UI system
 * Exports all components, providers, and utilities
 */

// Re-export UI providers (types, registry, implementations)
export * from './providers';

// Re-export base classes
export { BaseElement } from './components/foundation/base-element';
export { MapChildElement } from './components/foundation/map-child-element';
export { BaseControl } from './components/foundation/base-control';

// Re-export controls (molecules)
export * from './components/molecules/controls';

// Re-export catalog components (atoms + organisms)
export * from './components/atoms';
export * from './components/organisms';

// Explicit re-exports so bundlers (Rollup/Vite) resolve them from the barrel
export { createScrollIdle } from './components/organisms/map/_impl/map-surface/scroll-idle';
export {
  onMapReadyInContainer,
  onMapUnloadInContainer,
  onMapUnfreezeInContainer,
} from './components/organisms/map/_impl/map-surface/map-utils';
export { MapElement } from './components/organisms/map/map';
export { parseUrlHashState } from './components/organisms/map/surface/map-url-sync';

// Auto-register all components (side-effects)
import './components/molecules/controls/navigation-control';
import './components/molecules/controls/scale-control';
import './components/molecules/controls/fullscreen-control';
import './components/molecules/controls/geolocate-control';
import './components/molecules/controls/terrain-control';
import './components/molecules/controls/buildings-control';
import './components/molecules/controls/actions-control';
import './components/organisms/map/map';
import './components/atoms/marker';
import './components/atoms/point/point';
import './components/organisms/point-layer/point-layer';
import './components/atoms/polygon';
import './components/atoms/polyline';
import './components/organisms/popup/popup';
import './components/organisms/layer/layer';
import './components/atoms/h3';
import './components/atoms/isochrone/isochrone';
import './components/organisms/map-collection/map-collection';
