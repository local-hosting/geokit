# Changelog

## 0.4.16

- **Fix:** `service` plugin loaders no longer dynamic-import unpublished relative paths
  (`../../providers/maptiler/src/…`). Consumer Vite/Rollup builds (e.g. fieldwise-canvas)
  failed with `Could not resolve …/maptiler/src/index.ts`. Loaders now use
  `@local-hosting/geokit/{maptiler,mapbox,foursquare,google}` with `@vite-ignore`;
  optional plugins still fail soft at runtime when those exports are stripped from the npm pack.

## 0.4.15

Supply-chain and install surface (Socket / npm dependency graph):

- **Optional peers** (install when you use the feature): `mapbox-gl`, `@maptiler/sdk`, `@protomaps/basemaps`, `@turf/buffer`.
- Default runtime install keeps **MapLibre** + **pmtiles** and the slim **@turf/\*** set used by `@local-hosting/geokit/core/turf`.
- Removed unused npm deps: **`shapefile`** (and transitive **`text-encoding`**), **`@turf/boolean-contains`**, **`@turf/convex`**.
- **`@types/geojson`** is no longer a published runtime dependency.
- CI: `check-turf-deps` and `check-map-provider-deps` keep manifests aligned with imports.

**Consumer action:** if you use Mapbox, MapTiler, Protomaps, or Turf line/polygon buffer APIs, add the matching optional peers to your app’s `dependencies`.

## 0.4.14

Patch release on npmjs (prior tarball layout).