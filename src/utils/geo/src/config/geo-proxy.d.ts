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
export declare const GEO_PROXY_ROOT = "/__geo";
export declare const GEO_FOURSQUARE_PROXY_PREFIX = "/__geo/foursquare";
export declare const GEO_MAPTILER_API_PROXY_PREFIX = "/__geo/maptiler-api";
export declare const GEO_MAPTILER_CDN_PROXY_PREFIX = "/__geo/maptiler-cdn";
/** Normalize to a trailing slash for prefix rewrites. */
export declare function geoProxyPathWithSlash(prefix: string): string;
export declare const GEO_MAPTILER_API_PROXY: string;
export declare const GEO_MAPTILER_CDN_PROXY: string;
/** True when `url` is already routed through a host geo proxy path. */
export declare function isSameOriginGeoProxyPath(url: string): boolean;
/** Expand relative proxy paths to absolute URLs for worker fetches. */
export declare function absolutizeSameOriginGeoProxyPath(url: string): string;
