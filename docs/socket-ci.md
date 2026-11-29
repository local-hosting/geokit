# Socket supply-chain scans in CI

Geokit uses the **Socket GitHub App** on the **localhosting** org. You already get check runs on pull requests (for example **Socket Security: Pull Request Alerts** and **Socket Security: Project Report**). Repository policy lives in [`socket.yml`](../socket.yml) at the repo root.

## What runs today

| Mechanism | Role |
| --- | --- |
| [Socket GitHub App](https://docs.socket.dev/docs/socket-for-github) | Default: manifest ingest, PR alerts, comments, check runs on `main` and PRs |
| [`socket.yml`](../socket.yml) | When to run PR scans (`triggerPaths`), dependency overview comments |
| [`ci.yml`](../.github/workflows/ci.yml) | Build/test; **does not** replace Socket — run in parallel |

Do **not** add the [Socket Python `socketcli` workflow](https://docs.socket.dev/docs/socket-for-github-actions) on repos that already use the GitHub App — you get duplicate comments and checks ([Scan from CI/CD](https://docs.socket.dev/docs/sca-ci)).

## Make Socket block merges (recommended)

In GitHub **Settings → Branches** for `main` (org or repo ruleset):

1. Require status checks before merging.
2. Require at least:
   - **Socket Security: Pull Request Alerts**
   - **ci** (this repo’s `check` job)

On Socket [Dashboard → Policies](https://socket.dev/dashboard), set alert actions for **Critical** / **High** to **Error** (block) where you want the check run to fail; use **Warn** while rolling out.

## Tuning this monorepo

- **`triggerPaths`** — PR scans only when root or slice `package.json` / `yarn.lock` change. Adjust if you add new workspace manifests.
- **`projectIgnorePaths`** — add only if Socket should skip ingesting certain subtrees (see Socket docs). Default ignores include `node_modules` and `.yarn`.

After dependency upgrades, re-open the PR or push an empty commit so Socket rescans; export org alerts from the dashboard when triaging (PDF/CSV).

## Optional: CLI scan (no GitHub App)

Use only on a repo **without** the app installed:

1. Org secret **`SOCKET_SECURITY_API_KEY`** — scopes: `full-scans:create`, `full-scans:list`, `diff-scans:create`, `diff-scans:list`, `repo:list`, `repo:create` ([API key doc](https://docs.socket.dev/docs/create-socket-api-key-for-cicd)).
2. Add [`.github/workflows/socket.yml`](https://docs.socket.dev/docs/socket-for-github-actions) from Socket docs (`socketcli --scm github`).

## Local / Composer

- **MCP:** `https://mcp.socket.dev/` (OAuth) — `depscore` for `npm/@local-hosting/geokit@<version>`.
- **CLI:** `socket login` then `socket package score npm @local-hosting/geokit@<version> --markdown`.

## Related

- npm publish: [npmjs-publish.md](./npmjs-publish.md)
- Package scores: [Socket Package Scores](https://docs.socket.dev/docs/package-scores)