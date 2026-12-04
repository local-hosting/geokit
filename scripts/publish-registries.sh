#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
cd "${root}"

if [[ -z "${GITHUB_PACKAGES_TOKEN:-}" ]]; then
  echo "publish-registries: set GITHUB_PACKAGES_TOKEN" >&2
  exit 1
fi

NODE_AUTH_TOKEN="${GITHUB_PACKAGES_TOKEN}" bash scripts/publish-packages.sh

echo "publish-registries OK"