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
npm publish --access public \
  --registry=https://registry.npmjs.org \
  --@local-hosting:registry=https://registry.npmjs.org
echo "publish-npmjs OK"