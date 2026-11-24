# Geokit docs

**Start here:** [architecture.md](architecture.md) — `src/` layout (`utils` | `service` | `ui` | `providers`), install subpaths, bootstrap.

## Guides

| Doc | Contents |
|-----|----------|
| [architecture.md](architecture.md) | Package graph, capability routers, import tiers |
| [utils-package.md](utils-package.md) | `@local-hosting/geokit/utils` and legacy `core`/`h3`/`env` aliases |
| [ui-architecture.md](ui-architecture.md) | Atomic UI layers, facades, map engines |
| [providers.md](providers.md) | Map backends (MapTiler / Mapbox / Protomaps) vs HTTP plugins |
| [EVENTS.md](EVENTS.md) | `gk-*` custom events |
| [offline.md](offline.md) | Offline map contract |
| [parity.md](parity.md) | TypeScript ↔ Swift fixtures |

## In-repo references

| Topic | Path |
|-------|------|
| Vendor plugins (`util` / `service` / `ui`) | [src/providers/README.md](../src/providers/README.md) |
| UI `gk-*` layer catalog | [src/ui/core/gk-tag-layers.json](../src/ui/core/gk-tag-layers.json) |
