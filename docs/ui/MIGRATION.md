# Geokit UI — atomic folder migration

Branch `refactor/atomic` relocates `src/ui/components/` from `elements/` + `controls/` into atomic layers. **Custom element tag names are unchanged.**

## Path mapping (source)

| Before | After |
|--------|--------|
| `components/base-element.ts` (and siblings) | `components/foundation/` |
| `components/controls/` | `components/molecules/controls/` |
| `components/elements/map/` | `components/organisms/map/` |
| `components/elements/map-collection/` | `components/organisms/map-collection/` |
| `components/elements/layer/` | `components/organisms/layer/` |
| `components/elements/popup/` | `components/organisms/popup/` |
| `components/elements/point/point-layer.ts` | `components/organisms/point-layer/point-layer.ts` |
| `components/elements/point/` (marker) | `components/atoms/point/` |
| `components/elements/h3.ts`, `polygon.ts`, … | `components/atoms/` |
| `components/elements/isochrone/` | `components/atoms/isochrone/` |
| `ions/` · `tokens/ions/` | ~~`components/ions/`~~ (retired) |

## npm export subpaths (additive + legacy)

New preferred keys:

| Key | Role |
|-----|------|
| `./ui/organisms/layer` | Shared-point stack, layer styles, boundaries, choropleth paint |
| `./ui/organisms/map` | `gk-map` host entry |
| `./ui/tokens/theme.css` | Geokit theme variables |

Legacy `./ui/elements/*`, `./ui/shared-points`, `./ui/layer-styles`, etc. remain for one release; `source` fields point at `lib/*` export shims or implementation paths under `components/`.

## Source import preference

- `@local-hosting/geokit/ui` barrel, or
- deep imports under `components/{foundation,ions,atoms,molecules,organisms}` (ions = CSS only).

## `core/` (non–custom-element UI)

Map orchestration, facades, view scope, storage, GeoJSON loader, and `elements-lite` live under `src/ui/core/`. npm export subpaths are unchanged (`ui/shared-points`, `ui/map-utils`, …).

## Bootstrap / dev

- Source: `src/ui/dev/` (npm: `@local-hosting/geokit/ui/bootstrap/*`).
- `ensure-map-ready` dynamic-imports `components/organisms/map-collection/map-collection`.

## Config URLs

- Basemap env: `@local-hosting/geokit/core/config/map-style`, `…/tile-cdn` (legacy `ui/config/*` aliases core).
- **Host proxy (not UI):** `@local-hosting/geokit/core/config/geo-proxy` (path prefixes) and `@local-hosting/geokit/core/config/maptiler-dev-proxy` (MapTiler URL rewrite). Legacy `@local-hosting/geokit/ui/config/maptiler-dev-proxy` and `ui/dev-proxy/maptiler` alias core.

## Consumer checklist (app integrators)

1. Optional: replace deep imports from `ui/elements/…` with `ui/elements/…` **same key** after geokit publish — no key change required if you only use export map paths.
2. If you import **relative paths into geokit source** (monorepo portal), update to `components/{foundation,ions,atoms,molecules,organisms}`.
3. Run `yarn check` in geokit (includes `check-gk-atomic-imports.mjs`).

## Tag catalog

`src/ui/core/gk-tag-layers.json` — `gk-marker` canonical, `gk-point` legacy alias (`tagAliases`).