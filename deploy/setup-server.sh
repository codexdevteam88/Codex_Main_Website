#!/usr/bin/env bash
# Codex CMS — Ubuntu server initial setup (Docker, firewall, optional hardening)
set -euo pipefail

if [ "$(id -u)" -ne 0 ]; then
  echo "Run as root: sudo bash deploy/setup-server.sh"
  exit 1
fi

export DEBIAN_FRONTEND=noninteractive

echo "==> Updating system packages..."
apt-get update
apt-get upgrade -y

echo "==> Installing prerequisites..."
apt-get install -y \
  ca-certificates \
  curl \
  gnupg \
  lsb-release \
  ufw \
  git \
  unzip \
  jq

echo "==> Installing Docker..."
install -m 0755 -d /etc/apt/keyrings
if [ ! -f /etc/apt/keyrings/docker.gpg ]; then
  curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /etc/apt/keyrings/docker.gpg
  chmod a+r /etc/apt/keyrings/docker.gpg
fi

ARCH="$(dpkg --print-architecture)"
CODENAME="$(. /etc/os-release && echo "${VERSION_CODENAME:-$VERSION_ID}")"
echo "deb [arch=${ARCH} signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu ${CODENAME} stable" \
  > /etc/apt/sources.list.d/docker.list

apt-get update
apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

systemctl enable docker
systemctl start docker

echo "==> Adding current sudo user to docker group (if applicable)..."
if [ -n "${SUDO_USER:-}" ]; then
  usermod -aG docker "${SUDO_USER}"
  echo "User ${SUDO_USER} added to docker group. Log out and back in for group changes."
fi

echo "==> Configuring UFW firewall..."
ufw --force reset
ufw default deny incoming
ufw default allow outgoing
ufw allow OpenSSH
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable
ufw status verbose

echo "==> Optional: fail2ban for SSH protection..."
read -r -p "Install fail2ban? [y/N] " INSTALL_FAIL2BAN
if [[ "${INSTALL_FAIL2BAN}" =~ ^[Yy]$ ]]; then
  apt-get install -y fail2ban
  systemctl enable fail2ban
  systemctl start fail2ban
fi

echo "==> Optional: 2GB swap file (recommended on 2GB droplets)..."
read -r -p "Create 2GB swap? [y/N] " CREATE_SWAP
if [[ "${CREATE_SWAP}" =~ ^[Yy]$ ]]; then
  if [ ! -f /swapfile ]; then
    fallocate -l 2G /swapfile || dd if=/dev/zero of=/swapfile bs=1M count=2048
    chmod 600 /swapfile
    mkswap /swapfile
    swapon /swapfile
    echo '/swapfile none swap sw 0 0' >> /etc/fstab
    sysctl vm.swappiness=10
    echo 'vm.swappiness=10' >> /etc/sysctl.conf
  fi
fi

echo "==> Server setup complete."
echo "Next steps:"
echo "  1. Clone the repository to /var/www/codex (or your preferred path)"
echo "  2. cp .env.production.example .env.production && edit secrets"
echo "  3. bash deploy/deploy.sh"
