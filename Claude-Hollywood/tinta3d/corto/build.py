"""«El mirador» · corto de prueba de personaje del motor Tinta 3D (tinta3d/src) sobre el reproductor de Escenarios.
uso:  python build.py  → dist/el-mirador.html (un solo HTML, sin librerías; ábrelo en Chrome, Edge, Firefox o Safari con WebGL2).
?t=SEG salta a ese segundo · ?estilo=tinta|acuarela|lowpoly|natural · ?cuadros=1 los cuatro estilos · ?k=0.75 render más ligero.
Sin navegador: cd ../pruebas && python3 fotogramas.py --peli corto --video el-mirador.mp4 --t 0:23:24"""
import os, sys, subprocess
here = os.path.dirname(os.path.abspath(__file__)); HW = os.path.abspath(os.path.join(here, '..', '..'))
def rd(*p): return open(os.path.join(HW, *p), encoding='utf-8').read() + '\n'
def mods(*p): d = os.path.join(HW, *p); return [os.path.join(*p, f) for f in sorted(os.listdir(d)) if f.endswith('.js') and f[:2].isdigit()]
def main():
    parts = [os.path.join('laboratorio', 'src', '01_base.js')] + mods('escenarios', 'src') + mods('tinta3d', 'src') + [os.path.join('tinta3d', 'corto', 'escena.js'), os.path.join('tinta3d', 'corto', 'pelicula.js')]
    js = ''.join(rd(p) for p in parts)
    os.makedirs(os.path.join(here, 'dist'), exist_ok=True)
    jp = os.path.join(here, 'dist', '_all.js'); open(jp, 'w', encoding='utf-8').write(js)
    r = subprocess.run(['node', '--check', jp], capture_output=True, text=True)
    if r.returncode: print(r.stderr[:3000]); sys.exit(1)
    shell = open(os.path.join(here, 'shell.html'), encoding='utf-8').read(); out = shell.replace('/*__JS__*/', js)
    full = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + out.replace('<!--BODY-->', '</head><body>') + '</body></html>'
    open(os.path.join(here, 'dist', 'el-mirador.html'), 'w', encoding='utf-8').write(full)
    os.remove(jp); print('ok', round(len(full) / 1e6, 2), 'MB ·', len(parts), 'módulos')
main()
