#!/usr/bin/env bash
set -euo pipefail
policy=$(cat)
for setting in 'permitrootlogin no' 'passwordauthentication no' 'kbdinteractiveauthentication no' 'pubkeyauthentication yes' 'authenticationmethods publickey' 'permitemptypasswords no' 'gatewayports no'; do
    if ! grep -Fxq "$setting" <<< "$policy"; then
        printf 'SSH pre-start policy failed: %s\n' "$setting" >&2
        exit 1
    fi
done
