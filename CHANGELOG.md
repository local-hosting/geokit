# Changelog

## 0.4.16

Republication of **0.4.15** dependency graph (npm did not list `0.4.15` on the registry after CI publish).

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