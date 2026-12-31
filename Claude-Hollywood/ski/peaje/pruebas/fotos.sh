#!/bin/bash
# fotos sueltas de los dos cortos:  bash pruebas/fotos.sh 2d "7 33 38"   → dist/2d/dist/t-*.png
cd "$(dirname "$0")/.."; P=../../../plugins; v=$1; [ $v = 2d ] && S=$P/almagre-2d/skills/almagre-2d || S=$P/almagre-2-5d/skills/almagre-2-5d
rm -f dist/$v/dist/t-*.png; timeout 200 python3 $S/scripts/verifica.py dist/$v --t $2 > /dev/null
python3 - "$v" $2 <<'P'
import sys; from PIL import Image
v,T=sys.argv[1],sys.argv[2:]; I=[Image.open(f'dist/{v}/dist/t-{t}.png').convert('RGB').resize((800,450)) for t in T]; W=Image.new('RGB',(1600,450*((len(I)+1)//2)))
for i,m in enumerate(I): W.paste(m,(i%2*800,i//2*450))
W.save(f'dist/{v}/tira.jpg',quality=88)
P
