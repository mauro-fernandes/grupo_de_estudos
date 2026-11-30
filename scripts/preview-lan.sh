#!/usr/bin/env bash
# Serve o build estático na LAN via HTTPS (necessário para o Service Worker do MSW).
# Uso: npm run preview:lan            (detecta IP; hostname = <hostname>.local)
#      LAN_IP=192.168.15.5 LAN_HOST=meu-pc.local PORT=9443 npm run preview:lan
set -euo pipefail

PORT="${PORT:-8443}"
LAN_IP="${LAN_IP:-$(hostname -I | awk '{print $1}')}"
LAN_HOST="${LAN_HOST:-$(hostname).local}"
CERT_DIR=".certs"   # *.pem já está no .gitignore

if [ -z "$LAN_IP" ]; then
  echo "Não foi possível detectar o IP da LAN. Defina LAN_IP=..." >&2
  exit 1
fi

if ! command -v mkcert >/dev/null 2>&1; then
  echo "mkcert não encontrado. O Chrome só registra o Service Worker com certificado confiável." >&2
  echo "Instale: https://github.com/FiloSottile/mkcert#installation (ex.: sudo apt install mkcert libnss3-tools)" >&2
  exit 1
fi

mkdir -p "$CERT_DIR"
# Regenera o certificado se não existir ou se o IP/hostname mudou.
CERT_ID="$LAN_IP $LAN_HOST"
if [ ! -f "$CERT_DIR/cert.pem" ] || [ "$(cat "$CERT_DIR/id" 2>/dev/null)" != "$CERT_ID" ]; then
  mkcert -install
  mkcert -cert-file "$CERT_DIR/cert.pem" -key-file "$CERT_DIR/key.pem" \
    "$LAN_IP" "$LAN_HOST" localhost 127.0.0.1
  echo "$CERT_ID" > "$CERT_DIR/id"
fi

# Build na raiz (sem PAGES_BASE_PATH).
PAGES_BASE_PATH="" npx next build

echo "Acesse: https://$LAN_HOST:$PORT  ou  https://$LAN_IP:$PORT"
exec npx --yes serve@14 out -l "$PORT" \
  --ssl-cert "$CERT_DIR/cert.pem" --ssl-key "$CERT_DIR/key.pem"
