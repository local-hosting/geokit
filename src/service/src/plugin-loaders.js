/** Optional providers — package exports + @vite-ignore (not rewritten to unpublished relatives). */
export const loadMapTilerPlugin = () =>
  import(/* @vite-ignore */ '@local-hosting/geokit/maptiler');
export const loadMapboxPlugin = () => import(/* @vite-ignore */ '@local-hosting/geokit/mapbox');
export const loadFoursquarePlugin = () =>
  import(/* @vite-ignore */ '@local-hosting/geokit/foursquare');
export const loadGooglePlacesPlugin = () =>
  import(/* @vite-ignore */ '@local-hosting/geokit/google');
