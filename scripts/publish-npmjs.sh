#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
cd "${root}"
if [[ -z "${NODE_AUTH_TOKEN:-}" ]]; then
  if ! npm whoami --registry=https://registry.npmjs.org >/dev/null 2>&1; then
    echo "publish-npmjs: npm login or set NODE_AUTH_TOKEN (automation token for @local-hosting)" >&2
    exit 1
  fi
fi
npm publish --access public \
  --registry=https://registry.npmjs.org \
  --@local-hosting:registry=https://registry.npmjs.org
echo "publish-npmjs OK"