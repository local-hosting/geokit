# Repository folder structure (Utils vs UI)

Canonical cross-platform layout. Swift mirror: [`geokit-swift/docs/folder-structure.md`](../../geokit-swift/docs/folder-structure.md).

## Top level (`geokit/src/`)

| Folder | Role | Swift analogue |
|--------|------|----------------|
| **`core/`** | Geo math + map contract source (`utils/*`, `contract/`) | `GeoKitCore` + `GeoKitContract` |
| **`h3/`**, **`env/`**, **`crosswalk/`**, **`formats/`** | Additional utils slices | `GeoKitCore/Utils/h3` (H3); env has no Swift module |
| **`ui/`** | Custom elements, tokens, adapters | `GeoKitUI`, `GeoKitUIMapbox` |
| **`service/`** | HTTP capability routers | — |
| **`providers/`** | Vendor plugins: `util` \| `service` \| `ui` | Mapbox → `GeoKitUIMapbox` |

```text
src/
├── core/           ← UTILS + contract (npm @local-hosting/geokit/core)
│   └── src/
│       ├── utils/    parity domains (bounds, bearing, …)
│       └── contract/ offline + lifecycle ids
├── h3/             ← @local-hosting/geokit/h3
├── env/            ← @local-hosting/geokit/env
├── crosswalk/
├── formats/
├── ui/             ← UI (web map surface)
│   └── src/        elements, facades, bootstrap
├── service/
└── providers/
```

## Utils — TypeScript detail

### `src/core/src/`

| Path | npm subpath | Swift |
|------|-------------|--------|
| **`utils/<domain>/`** | `@local-hosting/geokit/core/<domain>` | `GeoKitCore/Utils/<domain>/` |
| **`contract/`** | `@local-hosting/geokit/core/contract` | `GeoKitContract/` |

### Other utils packages

| Folder | Import |
|--------|--------|
| `src/h3/src/` | `@local-hosting/geokit/h3` |
| `src/env/src/` | `@local-hosting/geokit/env` |
| `src/crosswalk/src/` | `@local-hosting/geokit/crosswalk` |
| `src/formats/src/` | `@local-hosting/geokit/formats` |

## UI — TypeScript (`src/ui/`)

| Path | Role | Swift |
|------|------|--------|
| **`src/ui/src/`** | `gk-*` sources, `elements-lite`, facades | `GeoKitUI/Components/`, `Bootstrap/`, `Utils/` |
| **`config/`** | Build/test config for UI slice | — |

**Rule:** Geo math and offline **policy numbers** live under **`core/`**. **Rendering and lifecycle** live under **`ui/`** or **`providers/*/ui`**.

## Build outputs

Dist: `src/core/dist/`, `src/ui/dist/`, … Post-build: `yarn build:postprocess-dist`.

## Verification

- `yarn check:folder-layout`
- `yarn check:parity-fixtures` / `yarn verify:parity` (sibling `geokit-swift`)

See [architecture.md](architecture.md), [parity.md](parity.md).