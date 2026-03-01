#!/usr/bin/env bash
set -euo pipefail

CONTAINER_NAME="${1:-star-wars-proxy}"
CERT_PATH_IN_CONTAINER="/etc/nginx/certs/star-wars.localhost.crt"
TMP_CERT="$(mktemp /tmp/star-wars.localhost.XXXXXX.crt)"

cleanup() {
  rm -f "$TMP_CERT"
}
trap cleanup EXIT

if ! docker ps --format '{{.Names}}' | grep -q "^${CONTAINER_NAME}$"; then
  echo "Container '${CONTAINER_NAME}' is not running. Start it first with: docker compose up -d --build"
  exit 1
fi

docker cp "${CONTAINER_NAME}:${CERT_PATH_IN_CONTAINER}" "$TMP_CERT"

OS_NAME="$(uname -s)"

if [ "$OS_NAME" = "Darwin" ]; then
  sudo security add-trusted-cert -d -r trustRoot -k /Library/Keychains/System.keychain "$TMP_CERT"
  echo "Certificate installed on macOS. Open https://star-wars.localhost"
  exit 0
fi

if [ "$OS_NAME" = "Linux" ]; then
  if command -v update-ca-certificates >/dev/null 2>&1; then
    sudo cp "$TMP_CERT" /usr/local/share/ca-certificates/star-wars.localhost.crt
    sudo update-ca-certificates
    echo "Certificate installed using update-ca-certificates."
    exit 0
  fi

  if command -v update-ca-trust >/dev/null 2>&1; then
    sudo cp "$TMP_CERT" /etc/pki/ca-trust/source/anchors/star-wars.localhost.crt
    sudo update-ca-trust
    echo "Certificate installed using update-ca-trust."
    exit 0
  fi
fi

echo "Automatic certificate installation is not supported on this OS."
echo "The certificate was extracted to: $TMP_CERT"
echo "Install it manually as a trusted root certificate and then open https://star-wars.localhost"
