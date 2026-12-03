# Waystone

Maps and places for apps that need more than a single vendor SDK.

Waystone exists so product teams can host maps, search for places, and run routing/isochrone-style workflows without locking the whole stack to one provider. Core geometry stays separate from UI; UI stays separate from provider plugins. Swap MapTiler, Mapbox, Google, Foursquare, and friends through the same service surface.

Published as **`@local-hosting/waystone`** (subpath exports). Install notes: [docs/architecture.md](docs/architecture.md#install).

## Slices

| Subpath | Role |
|---------|------|
| `env` | Credentials and service-key bootstrap |
| `h3` | Hex grid geometry |
| `core` | Geo utilities (no map UI) |
| `ui` | Map web components and adapters |
| `service` | API registry, routing, plugin hooks |
| `crosswalk` | Place/identity crosswalk (H3, ZIP, DMA, …) |
| `foursquare` / `google` / `mapbox` / `maptiler` / `here` / `osm` / `esri` | Provider plugins |

More detail: [docs/README.md](docs/README.md).

## Develop

```bash
yarn install
yarn build
yarn test
yarn typecheck
yarn demo
```

Requires **Node ≥ 26**.
