#!/usr/bin/env bash
set -euo pipefail

CDPATH='' cd -- "$(dirname -- "${BASH_SOURCE[0]}")"

case "${1:-web}" in
  web)
    if [[ ! -f node_modules/.modules.yaml || ! -x node_modules/.bin/vite ]]; then
      pnpm install --frozen-lockfile --prod=false
    fi
    if [[ ! -f dist/index.html ]]; then
      pnpm run build
    fi
    exec pnpm run preview --port 7006 --strictPort
    ;;
  mcp)
    shift
    exec node mcp/server.mjs "$@"
    ;;
  *)
    printf 'Usage: %s [web | mcp [options]]\n' "${0##*/}" >&2
    exit 2
    ;;
esac
