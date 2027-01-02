#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
python3 -m venv "$HOME/.venvs/coding-tools"
"$HOME/.venvs/coding-tools/bin/python" -m pip --isolated install --index-url https://pypi.org/simple --only-binary=:all: --require-hashes -r .devcontainer/requirements-mcp.txt
node --version
bash .devcontainer/verify.sh
