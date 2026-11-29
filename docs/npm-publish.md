# Publish `@local-hosting/geokit` on npmjs.com

**Default: GitHub Actions + [npm Trusted Publishing](https://docs.npmjs.com/trusted-publishers/) (OIDC).** No long-lived `NPM_TOKEN` for routine releases.

GitHub Packages publishing (optional, separate) remains in `scripts/publish-packages.sh` / `scripts/publish-registries.sh`.

## One-time: Trusted Publisher on npmjs.com

1. [npmjs.com](https://www.npmjs.com) → **Packages** → **`@local-hosting/geokit`** → **Settings** → **Trusted publishing** → **GitHub Actions**.
2. Add:

   | Organization or user | Repository | Workflow filename |
   | --- | --- | --- |
   | `local-hosting` | `geokit` | `publish-npmjs.yml` |

3. Enable **Allow `npm publish`** (direct publish, not staged-only).
4. `package.json` **`repository.url`** must be `https://github.com/local-hosting/geokit`.
5. `publishConfig.registry` must be **`https://registry.npmjs.org`** (GH Packages publish scripts pass `--registry` explicitly).

Workflow grants `id-token: write`; `setup-node` uses `registry-url: https://registry.npmjs.org`; `scripts/publish-npmjs.sh` passes `--provenance` on GitHub-hosted runners.

## CI release

1. Merge to `main` with a **new** `package.json` **version** (npm rejects republishing an existing version).
2. **Actions** → **Publish npmjs.com** → **Run workflow** (or push tag `v*`).

Verify:

```bash
npm view @local-hosting/geokit version --registry=https://registry.npmjs.org
```

## Consumers

Fieldwise, twinfile, and siblings resolve **`@local-hosting/geokit`** from public npmjs when root `resolutions` use `npm:^x.y.z` and `.npmrc` does **not** set `@local-hosting:registry` to GitHub Packages for the whole scope.