#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
py="$HOME/.venvs/coding-tools/bin/python"
timeout 45 "$py" -I .devcontainer/check.py
timeout 45 "$py" -I .devcontainer/verify_read.py
