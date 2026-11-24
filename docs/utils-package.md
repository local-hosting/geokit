# Utils scope (`@local-hosting/geokit/utils`)

Geokit ships as **one** npm package. Non-map code lives in the **utils** scope: geo helpers, H3, env keys, crosswalk, formats, and host basemap/proxy config.

## Canonical imports

| Area | Subpath |
|------|---------|
| Geo toolkit | `@local-hosting/geokit/utils`, `…/utils/distance`, `…/utils/bounds`, … |
| H3 | `@local-hosting/geokit/utils/h3`, `…/utils/h3/lite` |
| Env | `@local-hosting/geokit/utils/env`, `…/utils/env/service-keys` |
| Crosswalk | `@local-hosting/geokit/utils/crosswalk`, `…/utils/crosswalk/us` |
| Host / CDN | `@local-hosting/geokit/utils/config/geo-proxy`, `…/map-style`, `…/tile-cdn`, `…/maptiler-dev-proxy` |

Legacy `./core`, `./h3`, `./env`, and `./crosswalk` subpaths remain **aliases** during migration.

## Dependency edges

- **Utils** must not import `@local-hosting/geokit/ui` or `…/service`.
- **Service** must not import UI.
- **UI** may import utils and service (capabilities only).

CI: `scripts/check-geokit-scope-imports.mjs` (utils/service must not import UI), `scripts/check-public-exports.mjs` (no `ui/lib` or `_impl` in root `exports`).

Host basemap/proxy config is **utils-only**: `@local-hosting/geokit/utils/config/*`. UI map providers import those paths, not `ui/config`.

## Repo layout

Sources: `src/utils/`, `src/ui/`, `src/service/`, and `src/providers/<vendor>/{util,service,ui}` — see [providers README](../src/providers/README.md).

See [architecture.md](./architecture.md) for the full package map.