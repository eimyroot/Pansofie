#!/usr/bin/env bash
set -euo pipefail
# Never invoke the original SSH startup entrypoint until the policy passes.
if [ "$(id -u)" -eq 0 ]; then
    /usr/local/share/aion-verify-ssh-runtime.sh
else
    sudo -n /usr/local/share/aion-verify-ssh-runtime.sh
fi
exec /usr/local/share/ssh-init-upstream.sh "$@"
