#!/usr/bin/env bash
set -euo pipefail
/usr/sbin/sshd -t
for principal in vscode root; do
    /usr/sbin/sshd -T -C "user=$principal,host=localhost,addr=127.0.0.1" | /usr/local/share/aion-verify-ssh-policy.sh
done
