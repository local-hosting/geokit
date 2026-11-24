# Geokit map UI architecture

Layer model for `src/ui/`. Only **`gk-*` tags** are catalog atoms/molecules/organisms.

## Stack (outside → in)

| Slice | Folder | Role |
|-------|--------|------|
| **tokens** | `tokens/` | Semantic theme: `--gk-popup-*`, `--gk-marker-color`, map chrome |
| **ions** | `tokens/ions/` | CSS primitives reused by tokens (shadow levels, radii) — **no component names** |
| **foundation** | `components/foundation/` | `BaseElement`, `MapChildElement`, `BaseControl` — **not in catalog** |
| **atoms** | `components/atoms/` | On-map units: `gk-marker` (`gk-point` alias), `gk-h3`, `gk-isochrone`, … |
| **molecules** | `components/molecules/` | Control bar: all `gk-control-*` |
| **organisms** | `components/organisms/` | Hosts: `gk-map`, `gk-layer`, `gk-popup`, … |
| **core** | `core/` | Facades, shared-points, storage, geojson-loader, view scope, elements-lite |

**Marker vs geo:** `gk-marker` is the canonical tag; `gk-point` registers the same class (legacy).

**Engines vs frameworks** (not atomic layers):

| Folder | Role |
|--------|------|
| `src/providers/<vendor>/ui/` | Map **engines** (MapTiler, Mapbox, Protomaps); `src/ui/providers/` = thin re-exports |
| `adapters/` | Vue / React / Svelte glue |
| `dev/` | Bootstrap (`@local-hosting/geokit/ui/bootstrap/*`) |

**Host / basemap config (not UI):** `@local-hosting/geokit/utils/config/*`.

**CI metadata:** `core/gk-tag-layers.json` (tag → layer). Not imported at runtime.

Implementation detail stays under `organisms/*/_impl` or in package **utils** when not UI.

Import boundaries: `scripts/check-gk-atomic-imports.mjs` on `components/{atoms,molecules,organisms}`.

Folder move notes: [ui/MIGRATION.md](ui/MIGRATION.md).

## Exports (target)

`@local-hosting/geokit/ui/theme.css` · `ui/ions/*` · allowlisted `ui/*` facades · `ui/{vue,react,svelte}` · `ui/bootstrap/*`.