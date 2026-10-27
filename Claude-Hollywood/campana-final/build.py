"""Campaña del final de temporada · cuatro shorts verticales (9:16) con escenas de «Agua pasada», en un solo HTML.
uso:  python build.py  → dist/campana-final.html (+ -artifact.html para publicar)
Concatena todo lo que usa «Agua pasada» (núcleo, motor, personajes, marcas, lo prestado, las zonas compartidas y su src,
sin tocarlo) + src/*.js (la campaña: montaje, tarjetas y sonido), comprueba la sintaxis con node --check y mete el JS en src/shell.html.
Las escenas se dibujan con la película original y el motor las reencuadra en vertical (25_vertical.js)."""
import os, sys, subprocess
here = os.path.dirname(os.path.abspath(__file__)); HW = os.path.abspath(os.path.join(here, '..'))
def rd(*p): return open(os.path.join(HW, *p), encoding='utf-8').read() + '\n'
def mods(*p): d = os.path.join(HW, *p); return [os.path.join(*p, f) for f in sorted(os.listdir(d)) if f.endswith('.js') and f[:2].isdigit()]
src = open(os.path.join(HW, 'agua-pasada', 'build.py'), encoding='utf-8').read(); ns = {'os': os, 'HW': HW}
exec(src[src.index('PRESTADOS'):src.index('def main')], ns); PRESTADOS = ns['PRESTADOS']
def main():
    parts = [os.path.join('laboratorio', 'src', '01_base.js')] + mods('escenarios', 'src') + [os.path.join('personajes', 'src', 'elenco.js'), os.path.join('marcas', 'src', 'marcas.js')] + PRESTADOS + mods('mapas', 'src') + mods('agua-pasada', 'src') + mods('campana-final', 'src')
    js = ''.join(rd(p) for p in parts)
    os.makedirs(os.path.join(here, 'dist'), exist_ok=True)
    jp = os.path.join(here, 'dist', '_all.js'); open(jp, 'w', encoding='utf-8').write(js)
    r = subprocess.run(['node', '--check', jp], capture_output=True, text=True)
    if r.returncode: print(r.stderr[:3000]); sys.exit(1)
    shell = open(os.path.join(here, 'src', 'shell.html'), encoding='utf-8').read(); out = shell.replace('/*__JS__*/', js)
    full = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + out.replace('<!--BODY-->', '</head><body>') + '</body></html>'
    open(os.path.join(here, 'dist', 'campana-final.html'), 'w', encoding='utf-8').write(full)
    open(os.path.join(here, 'dist', 'campana-final-artifact.html'), 'w', encoding='utf-8').write(out.replace('<!--BODY-->', ''))
    os.remove(jp); print('ok', round(len(full) / 1e6, 2), 'MB ·', len(parts), 'módulos')
main()
