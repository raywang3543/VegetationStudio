#!/usr/bin/env bash
set -euo pipefail

CDPATH='' cd -- "$(dirname -- "${BASH_SOURCE[0]}")"

case "${1:-web}" in
  web)
    exec node tooling/serve.mjs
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
