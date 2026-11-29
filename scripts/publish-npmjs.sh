#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
if [[ -z "${NODE_AUTH_TOKEN:-}" ]]; then
  echo "publish-npmjs: set NODE_AUTH_TOKEN (npm automation token for @local-hosting)" >&2
  exit 1
fi
cd "${root}"
npm publish --access public --registry=https://registry.npmjs.org
echo "publish-npmjs OK"