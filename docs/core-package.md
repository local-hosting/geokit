# `@local-hosting/geokit/core` (legacy alias)

**New code:** `@local-hosting/geokit/utils` — same geo toolkit, canonical layout under `src/utils/geo/`.

| Doc | Use for |
|-----|---------|
| [utils-package.md](utils-package.md) | Subpath table (`utils/distance`, `utils/bounds`, `utils/config/*`, …) |
| [architecture.md](architecture.md) | How `core` relates to `ui`, `service`, and `providers` |

The `core` import prefix remains a **semver-stable alias** to `utils/geo` slices. Prefer `utils/*` in new imports so paths match the repo tree.

API surface: discover via package `exports` in root `package.json` and `.d.ts` from `yarn build` — not duplicated in this doc.