#!/bin/sh
# D1 · hojas de contacto de mis escenas: sh pruebas/ate_hoja.sh nombre t0 t1 [paso] [cols]
cd "$(dirname "$0")/.." && free -m | sed -n 2p && SK_TAG=d1 PASO=${4:-2} COLS=${5:-6} node pruebas/hojas.js "$1" "$2" "$3"
