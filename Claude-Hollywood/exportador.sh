#!/bin/sh
# Claude Hollywood · abre el Exportador de vídeo (Linux). Los diálogos de archivos usan Tk si está (sudo apt install python3-tk); si no, el explorador propio.
cd "$(dirname "$0")"
if command -v python3 >/dev/null 2>&1; then exec python3 exportador/exportador.py "$@"; fi
echo "Falta Python 3. En Debian/Ubuntu: sudo apt install python3 python3-tk python3-pip"
