/** Dynamic provider entrypoints — package exports; post-build rewrite → publish dist relatives. */
export const loadMapTilerPlugin = () => import('@local-hosting/geokit/maptiler');
export const loadMapboxPlugin = () => import('@local-hosting/geokit/mapbox');
export const loadFoursquarePlugin = () => import('@local-hosting/geokit/foursquare');
export const loadGooglePlacesPlugin = () => import('@local-hosting/geokit/google');
