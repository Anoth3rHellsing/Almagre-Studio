#!/bin/bash
# Claude Hollywood · abre el Exportador de vídeo (Mac). Doble clic en el Finder (la primera vez: clic derecho → Abrir).
cd "$(dirname "$0")"
for PY in python3 /usr/local/bin/python3 /opt/homebrew/bin/python3; do
  if command -v "$PY" >/dev/null 2>&1; then exec "$PY" exportador/exportador.py "$@"; fi
done
osascript -e 'display dialog "Para exportar las películas a vídeo hace falta Python (gratis, desde python.org). Se abrirá la página de descarga; después vuelve a hacer doble clic en «Exportador»." buttons {"Abrir python.org"} default button 1 with title "Claude Hollywood"' >/dev/null 2>&1
open https://www.python.org/downloads/
