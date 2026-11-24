# Geokit map UI architecture

Layer model for `src/ui/`. Only **`gk-*` tags** are catalog atoms/molecules/organisms.

## Stack (outside → in)

| Slice | Folder | Role |
|-------|--------|------|
| **tokens** | `tokens/` | Semantic theme: `--gk-popup-*`, `--gk-marker-color`, map chrome |
| **ions** | `tokens/ions/` | CSS primitives reused by tokens (shadow levels, radii) |
| **foundation** | `components/foundation/` | `BaseElement`, `MapChildElement`, `BaseControl` — not in catalog |
| **atoms** | `components/atoms/` | On-map units: `gk-marker` (`gk-point` alias), `gk-h3`, `gk-isochrone`, … |
| **molecules** | `components/molecules/` | Control bar: all `gk-control-*` |
| **organisms** | `components/organisms/` | Hosts: `gk-map`, `gk-layer`, `gk-popup`, … |
| **core** | `core/` | Facades, shared-points, storage, geojson-loader, view scope, `elements-lite` |

**Marker vs geo:** `gk-marker` is canonical; `gk-point` is a legacy alias tag.

## Engines, adapters, bootstrap

| Area | Path | Role |
|------|------|------|
| Map engines | `src/providers/<vendor>/ui/` | MapTiler, Mapbox GL, Protomaps |
| UI shims | `src/ui/providers/` | Re-exports only — no new vendor logic |
| Framework glue | `src/ui/adapters/` | Vue / React / Svelte |
| Bootstrap | `src/ui/dev/` | `ensureMapReady` → `@local-hosting/geokit/ui/bootstrap/*` |

Host basemap/proxy config: `@local-hosting/geokit/utils/config/*` (not UI).

**CI:** `core/gk-tag-layers.json` (tag → layer). **Imports:** `scripts/check-gk-atomic-imports.mjs` on `components/{atoms,molecules,organisms}`.

## Folder migration (`refactor/atomic`)

`src/ui/src/` is flattened; custom element tag names are unchanged.

| Before (conceptual) | After |
|---------------------|--------|
| `components/elements/map/` | `components/organisms/map/` |
| `components/controls/` | `components/molecules/controls/` |
| `components/elements/point/` | `components/atoms/point/` |
| `src/ui/src/providers/` | `src/providers/<vendor>/ui/` + `src/ui/providers/` shims |
| `src/bootstrap/` | `src/ui/dev/` |

Prefer npm keys (`@local-hosting/geokit/ui/…` facades) over deep relative imports into geokit source.

## Exports

`@local-hosting/geokit/ui/theme.css` · `ui/*` facades (`map-utils`, `shared-points`, …) · `ui/{vue,react,svelte}` · `ui/bootstrap/*`.