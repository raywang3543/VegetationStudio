#!/usr/bin/env bash
set -euo pipefail

CDPATH='' cd -- "$(dirname -- "${BASH_SOURCE[0]}")"

if [[ ! -f node_modules/electron/shared-runtime.cjs || ! -x node_modules/.bin/electron || ! -x node_modules/.bin/vite ]]; then
  pnpm install --frozen-lockfile --prod=false
fi
if [[ ! -f dist/index.html ]]; then
  pnpm run build
fi

exec ./node_modules/.bin/electron electron/main.mjs "$@"
