/** Dynamic provider entrypoints — package exports; post-build rewrite → publish dist relatives. */
export const loadMapTilerPlugin = () => import('@local-hosting/waystone/maptiler');
export const loadMapboxPlugin = () => import('@local-hosting/waystone/mapbox');
export const loadFoursquarePlugin = () => import('@local-hosting/waystone/foursquare');
export const loadGooglePlacesPlugin = () => import('@local-hosting/waystone/google');
