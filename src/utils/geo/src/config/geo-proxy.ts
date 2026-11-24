/**
 * Same-origin geo vendor proxy **path contract** (`/__geo/...`).
 *
 * Geokit does **not** run a proxy server. Host apps (Vite dev, Vercel rewrites, edge
 * middleware) mount upstream forwards on these prefixes and set headers (e.g. MapTiler
 * Referer). Map code rewrites tile/style URLs to these paths so:
 *
 * - Referrer-locked MapTiler keys work in MapLibre workers (no Referer on worker fetches).
 * - Foursquare and other geo APIs can be called same-origin in the browser.
 *
 * Single source of truth for prefix strings — keep host proxy config aligned with this module.
 */

export const GEO_PROXY_ROOT = '/__geo';

export const GEO_FOURSQUARE_PROXY_PREFIX = `${GEO_PROXY_ROOT}/foursquare`;
export const GEO_MAPTILER_API_PROXY_PREFIX = `${GEO_PROXY_ROOT}/maptiler-api`;
export const GEO_MAPTILER_CDN_PROXY_PREFIX = `${GEO_PROXY_ROOT}/maptiler-cdn`;

/** Normalize to a trailing slash for prefix rewrites. */
export function geoProxyPathWithSlash(prefix: string): string {
  return prefix.endsWith('/') ? prefix : `${prefix}/`;
}

export const GEO_MAPTILER_API_PROXY = geoProxyPathWithSlash(GEO_MAPTILER_API_PROXY_PREFIX);
export const GEO_MAPTILER_CDN_PROXY = geoProxyPathWithSlash(GEO_MAPTILER_CDN_PROXY_PREFIX);

const LEGACY_MAPTILER_API = '/__maptiler-api/';
const LEGACY_MAPTILER_CDN = '/__maptiler-cdn/';

/** True when `url` is already routed through a host geo proxy path. */
export function isSameOriginGeoProxyPath(url: string): boolean {
  return (
    url.startsWith(`${GEO_PROXY_ROOT}/`) ||
    url.startsWith(LEGACY_MAPTILER_API) ||
    url.startsWith(LEGACY_MAPTILER_CDN)
  );
}

/** Expand relative proxy paths to absolute URLs for worker fetches. */
export function absolutizeSameOriginGeoProxyPath(url: string): string {
  if (typeof window === 'undefined') return url;
  if (url.startsWith('/') && isSameOriginGeoProxyPath(url)) {
    return `${window.location.origin}${url}`;
  }
  return url;
}