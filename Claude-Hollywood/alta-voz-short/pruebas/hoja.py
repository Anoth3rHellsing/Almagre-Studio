"""Hoja de contacto de las capturas de pruebas/capturas.js.  uso: python pruebas/hoja.py prefijo [columnas] [ancho_celda]
Lee dist/capturas/prefijo.json y escribe dist/capturas/hoja-prefijo.png (cada celda con su instante, en segundos del short)."""
import sys, json, os
from PIL import Image, ImageDraw
here = os.path.dirname(os.path.abspath(__file__)); cap = os.path.join(here, '..', 'dist', 'capturas')
pre = sys.argv[1]; cols = int(sys.argv[2]) if len(sys.argv) > 2 else 8; cw = int(sys.argv[3]) if len(sys.argv) > 3 else 240
L = json.load(open(os.path.join(cap, pre + '.json')))
im0 = Image.open(L[0][1]); ch = round(cw * im0.height / im0.width); rows = (len(L) + cols - 1) // cols
H = Image.new('RGB', (cols * cw, rows * (ch + 18)), (24, 24, 28)); d = ImageDraw.Draw(H)
for i, (t, f) in enumerate(L):
    x, y = (i % cols) * cw, (i // cols) * (ch + 18); H.paste(Image.open(f).convert('RGB').resize((cw, ch), Image.LANCZOS), (x, y + 18)); d.text((x + 4, y + 3), f'{t:.2f}', fill=(255, 230, 120))
H.save(os.path.join(cap, f'hoja-{pre}.png')); print(os.path.join(cap, f'hoja-{pre}.png'), H.size)
