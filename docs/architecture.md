# Architecture

Geokit uses **provider** in three meanings (HTTP plugin, map engine, env key). Each registry is separate — they are not interchangeable.

Vendor code lives under [`src/providers/`](../src/providers/README.md) (`util` | `service` | `ui` per vendor).

| Layer | Location | Role |
|-------|----------|------|
| **Service** | `@local-hosting/geokit/service` + `src/providers/*/service` | HTTP: place search, geocoding, isochrones, directions |
| **Plugin** | `GeokitServicePlugin` in each `src/providers/*/service` package | npm install boundary + `registerGeokitPlugin()` |
| **Map engine (ui)** | `src/providers/<vendor>/ui` + `_shared/ui/registry` | Map rendering (MapTiler SDK, Mapbox GL JS) |

```text
@local-hosting/geokit/foursquare          ← service package
  └── GeokitServicePlugin
        └── FoursquareService
              └── registerService('foursquare', …)

MapboxUIProvider            ← separate UI registry (draws the map)
```

Say **service**, **plugin**, or **UI provider** — not bare "provider".

## Monorepo layout

Three **public scopes** in one npm package (`@local-hosting/geokit`). See [utils-package.md](./utils-package.md).

| Scope | Path | Role |
|-------|------|------|
| **utils** | `src/utils/` (`geo`, `h3`, `env`, `crosswalk`, `formats`) | Geo, H3, env, host config — no map CEs |
| **ui** | `src/ui/` | `components/{foundation,atoms,molecules,organisms}` + `core/` (facades, loaders, storage); no `_impl` in export map |
| **service** | `src/service/` + `src/providers/*/service` | HTTP capabilities |

Import aliases `./core`, `./h3`, `./env`, `./crosswalk` point at `src/utils/*` slices.

| Package (legacy import) | Path |
|---------|------|
| `@local-hosting/geokit/env` | `src/utils/env/` → `utils/env` |
| `@local-hosting/geokit/h3` | `src/utils/h3/` → `utils/h3` |
| `@local-hosting/geokit/core` | `src/utils/geo/` → `utils/geo` |
| `@local-hosting/geokit/crosswalk` | `src/utils/crosswalk/` → `utils/crosswalk` |
| `@local-hosting/geokit/foursquare`, `@local-hosting/geokit/google`, `@local-hosting/geokit/mapbox`, `@local-hosting/geokit/maptiler`, `@local-hosting/geokit/here`, `@local-hosting/geokit/osm`, `@local-hosting/geokit/esri` | `src/providers/*/` |

## Install

npm ships **one** dependency: `@local-hosting/geokit` (all dist slices in the tarball). A slim app is built by **which subpaths you import**, not by installing multiple packages — your bundler only pulls what you reference.

| Need | Import subpath |
|------|----------------|
| Geo utils only | `@local-hosting/geokit/utils` (legacy `…/core`, `…/h3`, …) |
| Map UI | `@local-hosting/geokit/ui` |
| Place search / geocoding / isochrones | `@local-hosting/geokit/service` |
| Vendor APIs | `@local-hosting/geokit/foursquare`, `/mapbox`, `/maptiler`, … (see layout table above) |

## Bootstrap

**`ensureCapabilityRoutersReady()`** (`@local-hosting/geokit/service/builtins`): registers MapTiler + Mapbox routing plugins when env keys are present (geocoding, isochrone, directions).

**`ensurePlaceSearchRouterReady()`**: loads Foursquare + Google place-search plugins on demand, then rebuilds routers.

**Capability-specific helpers**: `ensureGeocodingRouterReady()`, `ensureIsochroneRouterReady()`.

**Opt-in**: HERE, OSM, Esri — register explicitly.

```typescript
import {
  ensureCapabilityRoutersReady,
  ensurePlaceSearchRouterReady,
} from '@local-hosting/geokit/service/builtins';
import { registerOsmPlugin } from '@local-hosting/geokit-osm';

await ensureCapabilityRoutersReady();
await registerOsmPlugin();
await ensurePlaceSearchRouterReady();
```


## Same vendor, two jobs

| Concern | Import | Example |
|---------|--------|---------|
| Draw map | `@local-hosting/geokit/ui` | `MapboxUIProvider`, `<gk-map provider="mapbox">` |
| HTTP APIs | `@local-hosting/geokit/mapbox` | `MapboxService` (geocode, isochrone, directions) |

`<gk-isochrone>` uses the **service** registry (`getServiceForCapability('isochrone')`), not the UI provider registry.

## Authoring a service plugin

```typescript
import type { GeokitServicePlugin } from '@local-hosting/geokit/service/plugin';
import { Service } from '@local-hosting/geokit/service/types';
import { registerGeokitPlugin } from '@local-hosting/geokit/service/plugin';

class HerePlacesProvider extends Service {
  getName() { return 'here-places'; }
  getCapabilities() { return ['placeSearch'] as const; }
  async initialize() {}
  async placeSearch() { return []; }
}

export const herePlacesPlugin: GeokitServicePlugin = {
  name: 'here-places',
  capabilities: ['placeSearch'],
  createService: () => new HerePlacesProvider(),
  chain: { placeSearch: 'append' },
};

await registerGeokitPlugin(herePlacesPlugin, { apiKey: process.env.HERE_API_KEY });
```

## Framework adapters

Thin lifecycle glue over Web Components — optional peer deps per framework:

- `@local-hosting/geokit/ui/vue`
- `@local-hosting/geokit/ui/react`
- `@local-hosting/geokit/ui/svelte`
- `@local-hosting/geokit/ui/adapters/shared`

Import vendor service classes from `@local-hosting/geokit/<vendor>` (under `src/providers/<vendor>/service`), not from `@local-hosting/geokit/service`.

## Import tiers (tree-shaking)

| Tier | Package / subpath | Pulls `h3-js`? |
|------|-------------------|----------------|
| Distance / bounds | `@local-hosting/geokit/core/distance`, `@local-hosting/geokit/core/bounds` | No |
| Spatial H3 decode | `@local-hosting/geokit/core/spatial/decode` | Yes (via `@local-hosting/geokit/h3`) |
| Env keys | `@local-hosting/geokit/env`, `@local-hosting/geokit/env/service-keys` | No |
| H3 lite | `@local-hosting/geokit/h3/lite` | No |
| H3 full | `@local-hosting/geokit/h3` | Yes (peer) |
| H3 (legacy) | `@local-hosting/geokit/core/h3` | Yes — deprecated re-export of `@local-hosting/geokit/h3` |
| UI map | `@local-hosting/geokit/ui`, `@local-hosting/geokit/ui/elements-lite` | Via optional chunks |
| Service builtins | `@local-hosting/geokit/service/builtins` | No (explicit import) |
| Crosswalk | `@local-hosting/geokit/crosswalk`, `@local-hosting/geokit/crosswalk/us` | Via `@local-hosting/geokit/h3` when H3 lookups used |

Run `yarn workspace @local-hosting/geokit/core bundle-smoke` (included in `test:all`) to guard distance-only bundles.
