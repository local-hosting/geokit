# Waystone

![version](https://raw.githubusercontent.com/local-hosting/waystone/main/docs/badges/version.svg) ![tests](https://raw.githubusercontent.com/local-hosting/waystone/main/docs/badges/tests.svg)

**Provider-neutral maps, places, and spatial tools for application teams.**

Waystone separates spatial behavior from vendor implementations:

- core geometry and geographic utilities;
- map web components and framework adapters;
- place search, geocoding, routing, and isochrones;
- provider plugins for MapTiler, Mapbox, Google, Foursquare, HERE, OSM, and Esri;
- ZIP, DMA, and H3 crosswalks.

Core logic stays independent from UI. UI stays independent from service providers.

![A map interface built with Waystone](https://raw.githubusercontent.com/local-hosting/waystone/main/docs/assets/waystone-map-banner.png)

## Install

```bash
npm install @local-hosting/waystone
```

## Use

```ts
import { h3ToCoordinates, validateH3 } from '@local-hosting/waystone/h3';
import { ensureMapReady } from '@local-hosting/waystone/ui/bootstrap/ensure-map-ready';
import {
  ensureCapabilityRoutersReady,
  ensurePlaceSearchRouterReady,
} from '@local-hosting/waystone/service/builtins';

await ensureCapabilityRoutersReady();
await ensurePlaceSearchRouterReady();
```

## Package model

| Subpath | Purpose |
| --- | --- |
| `env` | Credentials and service-key bootstrap |
| `h3` | H3 geometry |
| `core` | Geographic utilities |
| `ui` | Map web components and framework adapters |
| `service` | Service registry, routing, and plugin hooks |
| `crosswalk` | ZIP, DMA, H3, and identity crosswalks |
| `foursquare` / `google` / `mapbox` / `maptiler` / `here` / `osm` / `esri` | Provider plugins |

## Framework adapters

- `@local-hosting/waystone/ui/vue`
- `@local-hosting/waystone/ui/react`
- `@local-hosting/waystone/ui/svelte`
- `@local-hosting/waystone/ui/adapters/shared`

## Documentation

- [Architecture](docs/architecture.md) — package graph, provider layers, and import tiers
- [Providers](docs/providers.md) — MapTiler and Mapbox UI/service integrations
- [Events](docs/EVENTS.md) — `gk-*` custom events
- [Offline](docs/offline.md) — map and storage contracts
- [TypeScript/Swift parity](docs/parity.md) — cross-platform layout and fixtures
- [Documentation index](docs/README.md) — complete package documentation

## Develop

This repository requires **Node ≥ 26**.

```bash
yarn install
yarn build
yarn test
yarn typecheck
yarn demo
```

Use `yarn check` for the complete validation suite.
