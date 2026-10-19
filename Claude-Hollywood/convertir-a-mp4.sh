#!/bin/sh
# Claude Hollywood · abre la ventana «Película → MP4» (Linux). Si falta Tk: sudo apt install python3-tk
cd "$(dirname "$0")"
if python3 -c "import tkinter" >/dev/null 2>&1; then exec python3 herramientas/convertir-a-mp4.pyw "$@"; fi
echo "Falta Python 3 con Tk. En Debian/Ubuntu: sudo apt install python3 python3-tk python3-pip"
