#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if ! command -v python3 >/dev/null 2>&1; then
  echo "No se encontró Python 3. Instálalo y vuelve a ejecutar este archivo." >&2
  exit 1
fi

PORT="$(python3 -c 'import socket; s = socket.socket(); s.bind(("127.0.0.1", 0)); print(s.getsockname()[1]); s.close()')"
URL="http://127.0.0.1:${PORT}"

cd "$ROOT_DIR"
echo "TASKMASTER está disponible en ${URL}"
if command -v xdg-open >/dev/null 2>&1; then
  (sleep 1; xdg-open "$URL" >/dev/null 2>&1) &
else
  echo "Abre esa dirección manualmente en tu navegador."
fi

exec python3 -m http.server "$PORT" --bind 127.0.0.1
