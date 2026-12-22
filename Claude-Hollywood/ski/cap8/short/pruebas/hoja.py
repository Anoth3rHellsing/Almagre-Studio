"""SKI · short · hoja de contacto de las capturas de pruebas/fotos.js.  uso: python pruebas/hoja.py dist/hoja.png COLS ANCHO a.png b.png …"""
import sys, os
from PIL import Image, ImageDraw
out, cols, tw = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); L = sys.argv[4:]
ims = [Image.open(f).convert('RGB') for f in L]; th = round(tw * ims[0].height / ims[0].width); rows = -(-len(ims) // cols)
S = Image.new('RGB', (cols * tw, rows * (th + 16)), (12, 12, 16)); d = ImageDraw.Draw(S)
for i, (im, f) in enumerate(zip(ims, L)):
    x, y = (i % cols) * tw, (i // cols) * (th + 16); S.paste(im.resize((tw, th), Image.LANCZOS), (x, y)); d.text((x + 3, y + th + 2), os.path.basename(f)[:-4], fill=(230, 230, 230))
S.save(out); print(out, S.size)
