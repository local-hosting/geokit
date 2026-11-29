# Publish `@local-hosting/geokit` on npmjs.com

## One-time setup

1. Create or join the **`@local-hosting`** organization on [npmjs.com](https://www.npmjs.com/org/create) (publish rights for scoped packages).
2. Create an **Automation** token on npm (Profile → Access Tokens).
3. Add it to this repo as **`NPM_TOKEN`** (Settings → Secrets and variables → Actions).

## CI

| Workflow | When | Registries |
| --- | --- | --- |
| [publish-packages.yml](../.github/workflows/publish-packages.yml) | Tag `v*` or manual | GitHub Packages always; npmjs when `NPM_TOKEN` is set |
| [publish-npmjs.yml](../.github/workflows/publish-npmjs.yml) | Tag `v*` or manual | npmjs only |

## Local

After `yarn prepare:publish` (or let `prepublishOnly` run):

```bash
export NODE_AUTH_TOKEN='<npm automation token>'
bash scripts/publish-npmjs.sh
```

Verify:

```bash
npm view @local-hosting/geokit version --registry=https://registry.npmjs.org
```