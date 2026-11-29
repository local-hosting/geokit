#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
cd "${root}"

if [[ -z "${GITHUB_PACKAGES_TOKEN:-}" ]]; then
  echo "publish-registries: set GITHUB_PACKAGES_TOKEN" >&2
  exit 1
fi

NODE_AUTH_TOKEN="${GITHUB_PACKAGES_TOKEN}" bash scripts/publish-packages.sh

if [[ "${GITHUB_ACTIONS:-}" == "true" ]]; then
  env -u NODE_AUTH_TOKEN bash scripts/publish-npmjs.sh
elif [[ -n "${NPMJS_TOKEN:-}" ]]; then
  NODE_AUTH_TOKEN="${NPMJS_TOKEN}" bash scripts/publish-npmjs.sh
else
  echo "publish-registries: skipping npmjs (set GITHUB_ACTIONS or NPMJS_TOKEN for local)"
fi

echo "publish-registries OK"