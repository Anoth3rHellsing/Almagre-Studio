# mosaico de recortes: python _pul2_mos.py salida cols t1 t2 …  (lee out/_pul2_c_<t>.png)
import sys
from PIL import Image, ImageDraw
out, cols, ts = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
W, H = (640, 360) if cols <= 2 else (480, 270)
im = Image.new('RGB', (W * cols, H * ((len(ts) + cols - 1) // cols)))
d = ImageDraw.Draw(im)
for i, t in enumerate(ts):
    im.paste(Image.open(f'pruebas/out/_pul2_c_{t}.png').resize((W, H)), ((i % cols) * W, (i // cols) * H)); d.text(((i % cols) * W + 4, (i // cols) * H + 2), t, fill=(255, 255, 0))
im.save(f'pruebas/out/{out}.png')
