#!/bin/sh
set -eu

CERT_DIR="/etc/nginx/certs"
CERT_FILE="$CERT_DIR/star-wars.localhost.crt"
KEY_FILE="$CERT_DIR/star-wars.localhost.key"

mkdir -p "$CERT_DIR"

if [ ! -f "$CERT_FILE" ] || [ ! -f "$KEY_FILE" ]; then
  cat > /tmp/openssl.cnf <<'EOF'
[ req ]
default_bits = 2048
distinguished_name = req_distinguished_name
prompt = no
x509_extensions = v3_req

[ req_distinguished_name ]
C = US
ST = Local
L = Local
O = Star Wars
OU = Development
CN = star-wars.localhost

[ v3_req ]
subjectAltName = @alt_names
keyUsage = critical, digitalSignature, keyEncipherment
extendedKeyUsage = serverAuth

[ alt_names ]
DNS.1 = star-wars.localhost
DNS.2 = localhost
EOF

  openssl req \
    -x509 \
    -nodes \
    -days 825 \
    -newkey rsa:2048 \
    -keyout "$KEY_FILE" \
    -out "$CERT_FILE" \
    -config /tmp/openssl.cnf

  rm -f /tmp/openssl.cnf
fi

exec nginx -g 'daemon off;'
