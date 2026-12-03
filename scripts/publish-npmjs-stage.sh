#!/usr/bin/env bash
# Bootstrap: create or stage @local-hosting/waystone on npmjs without a publish automation token.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
cd "${root}"
npm stage publish --access public \
  --registry=https://registry.npmjs.org \
  --@local-hosting:registry=https://registry.npmjs.org
version="$(node -p "require('./package.json').version")"
echo "publish-npmjs-stage: staged @local-hosting/waystone@${version}"
echo "Next: npm stage approve @local-hosting/waystone@${version}  # 2FA prompt"