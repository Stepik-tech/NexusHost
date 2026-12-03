#!/usr/bin/env bash
# Dedicated Debian/Ubuntu VPS. Existing configurations are not overwritten.
set -euo pipefail
umask 077
peer=${1:-}
[[ $EUID -eq 0 && $peer =~ ^[A-Za-z0-9+/]{43}=$ ]] || exit 1
source /etc/os-release
[[ $ID == ubuntu || $ID == debian ]] || { echo 'Ubuntu/Debian required' >&2; exit 1; }
conf=/etc/wireguard/nexushost.conf
[[ ! -e $conf ]] || { echo 'Existing configuration: refusing to overwrite' >&2; exit 1; }
[[ $(sysctl -n net.ipv6.conf.all.forwarding) == 0 ]] || { echo 'IPv6 forwarding already enabled' >&2; exit 1; }
export DEBIAN_FRONTEND=noninteractive
apt-get update >&2
apt-get install -y wireguard iptables iproute2 >&2
if ss -H -lun 'sport = :51820' | grep -q .; then echo 'UDP 51820 already in use' >&2; exit 1; fi
wan=$(ip -4 route get 1.1.1.1 | awk '{for(i=1;i<=NF;i++) if($i=="dev") {print $(i+1);exit}}')
[[ $wan =~ ^[A-Za-z0-9_.-]+$ && $wan != nexushost ]] || exit 1
private=$(wg genkey)
public=$(printf '%s\n' "$private" | wg pubkey)
install -d -m 700 /etc/wireguard
(set -o noclobber; cat > "$conf" <<CONFIG
[Interface]
Address = 10.77.0.1/24, fd77:6e65:7875::1/64
ListenPort = 51820
PrivateKey = $private
PostUp = iptables -I FORWARD 1 -i %i -o $wan -s 10.77.0.2/32 -j ACCEPT; iptables -I FORWARD 1 -i $wan -o %i -d 10.77.0.2/32 -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT; iptables -t nat -A POSTROUTING -s 10.77.0.2/32 -o $wan -j MASQUERADE
PostDown = iptables -D FORWARD -i %i -o $wan -s 10.77.0.2/32 -j ACCEPT; iptables -D FORWARD -i $wan -o %i -d 10.77.0.2/32 -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT; iptables -t nat -D POSTROUTING -s 10.77.0.2/32 -o $wan -j MASQUERADE

[Peer]
PublicKey = $peer
AllowedIPs = 10.77.0.2/32, fd77:6e65:7875::2/128
CONFIG
)
printf 'net.ipv4.ip_forward = 1\n' > /etc/sysctl.d/90-nexushost-vpn.conf
sysctl -w net.ipv4.ip_forward=1 >&2
systemctl enable --now wg-quick@nexushost >&2
wg show nexushost public-key | grep -Fx "$public" >/dev/null
printf 'NEXUS_PUBLIC_KEY=%s\n' "$public"
