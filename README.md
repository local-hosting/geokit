# Geokit monorepo

`@local-hosting/geokit` — core geo utils, map UI, and provider plugins (subpath exports below).

## Packages

| Package | Path | Description |
|---------|------|-------------|
| `@local-hosting/geokit/env` | `src/env/` | Service keys and map credential bootstrap |
| `@local-hosting/geokit/h3` | `src/h3/` | H3 hex grid geometry (peer: `h3-js`) |
| `@local-hosting/geokit/core` | `src/core/` | Core geo utilities (slim; no map UI) |
| `@local-hosting/geokit/ui` | `src/ui/` | Map Web Components, storage, adapters |
| `@local-hosting/geokit/service` | `src/service/` | API registry, composite routing, plugin hooks |
| `@local-hosting/geokit/crosswalk` | `src/crosswalk/` | Geo identity crosswalk (H3, ZIP, DMA, …) |
| `@local-hosting/geokit/foursquare` | `src/providers/foursquare/` | Foursquare Places search |
| `@local-hosting/geokit/google` | `src/providers/google/` | Google Places search |
| `@local-hosting/geokit/mapbox` | `src/providers/mapbox/` | Mapbox geocoding, isochrone, directions |
| `@local-hosting/geokit/maptiler` | `src/providers/maptiler/` | MapTiler geocoding |
| `@local-hosting/geokit/here` | `src/providers/here/` | HERE Places discover search |
| `@local-hosting/geokit/osm` | `src/providers/osm/` | OpenStreetMap Overpass place search |
| `@local-hosting/geokit/esri` | `src/providers/esri/` | Esri ArcGIS Places near-point search |

## Docs

See [docs/README.md](docs/README.md). Start with [docs/architecture.md](docs/architecture.md) (three-layer model and [Install](docs/architecture.md#install) for subpath imports).

**Install:** Public consumers use **[npmjs.com](https://www.npmjs.com/package/@local-hosting/geokit)** — no token:

```bash
npm install @local-hosting/geokit
```

GitHub Packages (`npm.pkg.github.com`) stays available for org CI; see [.npmrc.example](.npmrc.example). Maintainer **npmjs** publish: **[Trusted Publishing](docs/npm-publish.md)** via workflow **Publish npmjs.com** (OIDC — no long-lived npm token).

**npmjs tarball vs monorepo:** the published package ships **built slices** under `src/<slice>/dist/` (see [docs/npm-publish.md](docs/npm-publish.md)). Provider plugins **`./mapbox`**, **`./google`**, and **`./maptiler`** are **monorepo-only** today (source under `src/providers/*/src/`); npm publish includes **`./foursquare`** only. Use `@local-hosting/geokit/service` and env keys for routing in apps that install from npmjs.

**Node:** **≥ 26** locally and in CI (`engines`, `TOOLCHAIN_NODE` in workflows).

## Commands

```bash
yarn install
yarn build          # full monorepo dist (run-geokit-build full)
yarn build:publish  # npm slices only (skips UI tsc)
yarn test
yarn typecheck
yarn demo           # interactive map demos (demo/)
```

Package API reference: [docs/core-package.md](docs/core-package.md).
