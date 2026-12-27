#!/usr/bin/env bash
set -euo pipefail

CDPATH='' cd -- "$(dirname -- "${BASH_SOURCE[0]}")"

node tooling/setup.mjs prepare
exec node node_modules/electron/cli.js electron/main.mjs "$@"
