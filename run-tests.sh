#!/usr/bin/env bash
set -euo pipefail

cd -- "$(dirname -- "$0")/client"
exec npm test -- --watchAll=false --runInBand "$@"
