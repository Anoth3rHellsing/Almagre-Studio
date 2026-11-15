"""Mapas de Almagre · banco de pruebas de las zonas compartidas (mapas/src/*.js).
uso:  python build.py  → dist/mapas.html (+ -artifact.html)
Las zonas solo dependen del motor Escenarios (y, si están, de los cartones de la calle de «Entre el Vapor y el Bit» para el horizonte).
Una película las usa añadiendo mods('mapas', 'src') a su lista de módulos, antes de los suyos.
Parámetros: ?zona=plaza|playa|reserva|teatro|platea|ribera|casita|paseo|salabb · ?ren=0..1 · ?noche=0|1 · teclas 1–9 (zona), R (abandonada/renovada), N (noche)."""
import os, sys, subprocess
here = os.path.dirname(os.path.abspath(__file__)); HW = os.path.abspath(os.path.join(here, '..'))
def rd(*p): return open(os.path.join(HW, *p), encoding='utf-8').read() + '\n'
def mods(*p): d = os.path.join(HW, *p); return [os.path.join(*p, f) for f in sorted(os.listdir(d)) if f.endswith('.js') and f[:2].isdigit()]
def main():
    parts = [os.path.join('laboratorio', 'src', '01_base.js')] + mods('escenarios', 'src') + [os.path.join('personajes', 'src', 'elenco.js'), os.path.join('marcas', 'src', 'marcas.js'), os.path.join('vapor-y-bit', 'src', '40_calle.js')] + mods('mapas', 'src') + [os.path.join('mapas', 'banco', 'banco.js')]
    js = ''.join(rd(p) for p in parts)
    os.makedirs(os.path.join(here, 'dist'), exist_ok=True)
    jp = os.path.join(here, 'dist', '_all.js'); open(jp, 'w', encoding='utf-8').write(js)
    r = subprocess.run(['node', '--check', jp], capture_output=True, text=True)
    if r.returncode: print(r.stderr[:3000]); sys.exit(1)
    shell = open(os.path.join(here, 'banco', 'shell.html'), encoding='utf-8').read(); out = shell.replace('/*__JS__*/', js)
    full = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + out.replace('<!--BODY-->', '</head><body>') + '</body></html>'
    open(os.path.join(here, 'dist', 'mapas.html'), 'w', encoding='utf-8').write(full)
    open(os.path.join(here, 'dist', 'mapas-artifact.html'), 'w', encoding='utf-8').write(out.replace('<!--BODY-->', ''))
    os.remove(jp); print('ok', round(len(full) / 1e6, 2), 'MB ·', len(parts), 'módulos')
main()
