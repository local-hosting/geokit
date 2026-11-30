/** Dynamic provider entrypoints (relative paths — same layout as 0.4.15 publish). */
export const loadMapTilerPlugin = () => import('../../../providers/maptiler/src/index.ts');
export const loadMapboxPlugin = () => import('../../../providers/mapbox/src/index.ts');
export const loadFoursquarePlugin = () => import('../../../providers/foursquare/dist/esm/index.js');
export const loadGooglePlacesPlugin = () => import('../../../providers/google/src/index.ts');