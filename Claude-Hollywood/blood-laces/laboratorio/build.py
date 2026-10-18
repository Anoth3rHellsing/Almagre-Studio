"""Blood Laces · laboratorio de personajes: python build.py → dist/laboratorio.html (sprites, poses y retratos)."""
import os
here = os.path.dirname(os.path.abspath(__file__)); HW = os.path.abspath(os.path.join(here, '..', '..'))
rd = lambda *p: open(os.path.join(HW, *p), encoding='utf-8').read() + '\n'
base = 'const TAU = Math.PI * 2, PI = Math.PI; const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x; const lerp = (a, b, t) => a + (b - a) * t;\n'
js = base + rd('personajes', 'src', 'elenco.js') + rd('personajes', 'src', 'humanos.js') + rd('blood-laces', 'laboratorio', 'lab.js')
page = rd('blood-laces', 'laboratorio', 'lab.html').replace('/*__JS__*/', js)
os.makedirs(os.path.join(here, 'dist'), exist_ok=True)
open(os.path.join(here, 'dist', 'laboratorio.html'), 'w', encoding='utf-8').write(page)
print('ok', round(len(page) / 1e3), 'kB')
