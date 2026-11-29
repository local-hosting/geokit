#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
cd "${root}"
if [[ -z "${NODE_AUTH_TOKEN:-}" ]] && [[ "${GITHUB_ACTIONS:-}" != "true" ]]; then
  if ! npm whoami --registry=https://registry.npmjs.org >/dev/null 2>&1; then
    echo "publish-npmjs: use GitHub Actions Trusted Publishing, npm login, or NODE_AUTH_TOKEN" >&2
    exit 1
  fi
fi
publish_args=(--access public --registry=https://registry.npmjs.org --@local-hosting:registry=https://registry.npmjs.org)
if [[ "${GITHUB_ACTIONS:-}" == "true" ]]; then
  publish_args+=(--provenance)
  # Workflow already ran `yarn prepare:publish`; skip prepublishOnly rebuild.
  publish_args+=(--ignore-scripts)
fi
npm publish "${publish_args[@]}"
echo "publish-npmjs OK"