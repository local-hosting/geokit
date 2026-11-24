/**
 * Shared map-engine registry and types (vendor implementations live under providers/<vendor>/ui).
 */

export * from './types';
export * from './registry';
export * from './lazy-ui-provider';

export { MapTilerUIProvider } from '../../maptiler/ui/maptiler-provider';
export { MapboxUIProvider } from '../../mapbox/ui/mapbox-provider';
export { ProtomapsUIProvider } from '../../protomaps/ui/protomaps-provider';