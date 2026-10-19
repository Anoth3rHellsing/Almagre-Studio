#!/bin/bash
# Claude Hollywood · abre la ventana «Película → MP4» (Mac). Doble clic en el Finder.
cd "$(dirname "$0")"
for PY in python3 /usr/local/bin/python3 /opt/homebrew/bin/python3; do
  if command -v "$PY" >/dev/null 2>&1 && "$PY" -c "import tkinter" >/dev/null 2>&1; then exec "$PY" herramientas/convertir-a-mp4.pyw "$@"; fi
done
osascript -e 'display dialog "Para convertir las películas a MP4 hace falta Python (gratis, desde python.org). Se abrirá la página de descarga; después vuelve a hacer doble clic en «Convertir a MP4»." buttons {"Abrir python.org"} default button 1 with title "Claude Hollywood"' >/dev/null 2>&1
open https://www.python.org/downloads/
