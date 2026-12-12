#!/bin/sh
# D1 · fotos sueltas en una tira (para mirar de cerca): sh pruebas/ate_fotos.sh nombre t1 t2 …  → pruebas/out/hoja_<nombre>.png (640 px por foto, 3 columnas)
cd "$(dirname "$0")/.." && n="$1" && shift && free -m | sed -n 2p && SK_TAG=d1 node pruebas/ate_tira.js "$n" "$@"
