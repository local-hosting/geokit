# Vendor providers (`src/providers/`)

Per-vendor code for geolocation **APIs** (service), **offline helpers** (util), and **map engines** (ui). Platform registries stay in `src/service/` (HTTP) and `src/providers/_shared/ui/` (map rendering).

## Layout

```text
providers/
  _shared/ui/          # Map engine registry, types, lazy registration
  <vendor>/
    util/              # No network: URL builders, normalize, static-map adapters
    service/           # HTTP + GeokitServicePlugin (geocoding, placeSearch, …)
    ui/                # Browser map SDK (BaseUIProvider), optional
```

| Layer | Runs | Examples |
|-------|------|----------|
| **util** | Node or browser, no `fetch` | `foursquare-places.ts`, `normalize-maptiler-geocode.ts`, `mapbox/util/static-map.ts` |
| **service** | HTTP APIs | `MapboxService`, `registerMapboxPlugin` |
| **ui** | WebGL / map SDK | `MapboxUIProvider` |

## Vendors

| Vendor | util | service | ui |
|--------|------|---------|-----|
| mapbox | ✓ static-map | ✓ | ✓ |
| maptiler | ✓ geocode normalize, referer, static-map | ✓ | ✓ |
| protomaps | — | — | ✓ |
| foursquare, google, here, esri, osm | ✓ where needed | ✓ | — |

## Platform exceptions (stay outside `providers/`)

- Vendor-neutral geo, H3, env, crosswalk → `src/utils/`
- Capability routers, plugin loaders → `src/service/`
- `<gk-map>` and components → `src/ui/`
- `src/ui/providers/*.ts` — thin re-exports only; do not add new vendor logic there

## Imports

- Apps: `@local-hosting/geokit/mapbox`, `@local-hosting/geokit/foursquare`, … (service entry)
- Map registry: `@local-hosting/geokit/ui` re-exports `_shared/ui` via `src/ui/providers/` shims

## Adding a vendor

1. Create `providers/<name>/service/` (+ `util/` / `ui/` as needed).
2. Wire `package.json` `exports` and root `@local-hosting/geokit/<name>` subpath.
3. Add vitest slice under `providers/<name>/tests/`.
4. Do not place vendor-specific files under `src/utils/geo/config` or `src/ui/providers/` (except shims).