"""Archivos de A.G.U.A. · el primer año de Ramiro Lagos · construye el juego en un solo HTML (todo es código: dibujo y sonido).
uso:  python build.py  → dist/archivos-agua.html (+ -artifact.html para publicar)
Concatena, sin tocarlos: el núcleo (laboratorio/src/01_base.js), el motor de escenarios (escenarios/src, sin el reproductor
de películas), el elenco y las marcas, las zonas de Almagre (la calle y el parque de «Entre el Vapor y el Bit», Molienda de
«¿Para llevar?», el cuartel de A.G.U.A. de «Licencia para graznar» y las zonas compartidas de mapas/src), las Gotas de
«Agua pasada» y las poses de «Cuac-fu». Encima, src/*.js (el juego).
Comprueba que ningún nombre se declare dos veces (los módulos se concatenan) y la sintaxis con node --check."""
import os, re, sys, subprocess
here = os.path.dirname(os.path.abspath(__file__)); HW = os.path.abspath(os.path.join(here, '..'))
def rd(*p): return open(os.path.join(HW, *p), encoding='utf-8').read() + '\n'
def mods(*p, sin=()): d = os.path.join(HW, *p); return [os.path.join(*p, f) for f in sorted(os.listdir(d)) if f.endswith('.js') and f[:2].isdigit() and f not in sin]
PRESTADOS = [os.path.join('vapor-y-bit', 'src', f) for f in ('40_calle.js', '43_parque.js', '44_escena3.js')] + \
    [os.path.join('para-llevar', 'src', '10_molienda.js')] + [os.path.join('graznar', 'src', f) for f in ('10_util.js', '20_cuartel.js')] + \
    [os.path.join('agua-pasada', 'src', '05_reparto.js'), os.path.join('cuac-fu', 'src', '10_ramiro.js')]
DECL = re.compile(r'^(?:async\s+)?(?:function\s+([A-Za-z_$][\w$]*)|(?:const|let|var)\s+([A-Za-z_$][\w$]*))', re.M)
def main():
    parts = [os.path.join('laboratorio', 'src', '01_base.js')] + mods('escenarios', 'src', sin=('19_reproductor.js', '25_vertical.js')) + \
        [os.path.join('personajes', 'src', 'elenco.js'), os.path.join('marcas', 'src', 'marcas.js')] + PRESTADOS + mods('mapas', 'src') + mods('archivos-agua', 'src')
    seen, dup = {}, []
    for p in parts:
        for m in DECL.finditer(rd(p)):
            n = m.group(1) or m.group(2)
            if n in seen and seen[n] != p: dup.append(f'{n}: {seen[n]} y {p}')
            seen.setdefault(n, p)
    if dup: print('nombres repetidos:\n  ' + '\n  '.join(dup)); sys.exit(1)
    js = ''.join(rd(p) for p in parts)
    os.makedirs(os.path.join(here, 'dist'), exist_ok=True)
    jp = os.path.join(here, 'dist', '_all.js'); open(jp, 'w', encoding='utf-8').write(js)
    r = subprocess.run(['node', '--check', jp], capture_output=True, text=True)
    if r.returncode: print(r.stderr[:3000]); sys.exit(1)
    shell = open(os.path.join(here, 'src', 'shell.html'), encoding='utf-8').read(); out = shell.replace('/*__JS__*/', js)
    full = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + out.replace('<!--BODY-->', '</head><body>') + '</body></html>'
    open(os.path.join(here, 'dist', 'archivos-agua.html'), 'w', encoding='utf-8').write(full)
    open(os.path.join(here, 'dist', 'archivos-agua-artifact.html'), 'w', encoding='utf-8').write(out.replace('<!--BODY-->', ''))
    os.remove(jp); print('ok', round(len(full) / 1e6, 2), 'MB ·', len(parts), 'módulos')
main()
