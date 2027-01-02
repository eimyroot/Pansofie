#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
[ "$(id -u)" -eq 0 ]
# Hard dependency on official feature means openssh and its entrypoint are
# present during image build; no service starts in this feature.
test -x /usr/local/share/ssh-init.sh
test ! -e /usr/local/share/ssh-init-upstream.sh
install -d -m 0755 /etc/ssh/sshd_config.d
install -m 0644 00-aion-codespaces.conf /etc/ssh/sshd_config.d/00-aion-codespaces.conf
install -m 0755 verify-policy.sh /usr/local/share/aion-verify-ssh-policy.sh
install -m 0755 verify-runtime.sh /usr/local/share/aion-verify-ssh-runtime.sh
/usr/local/share/aion-verify-ssh-runtime.sh
mv /usr/local/share/ssh-init.sh /usr/local/share/ssh-init-upstream.sh
install -m 0755 ssh-init-guard.sh /usr/local/share/ssh-init.sh
