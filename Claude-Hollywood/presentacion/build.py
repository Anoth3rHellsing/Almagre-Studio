"""Almagre Studios · presentación del canal: construye el vídeo en un solo HTML.
uso:  python build.py  → dist/almagre-studios.html (+ -artifact.html para publicar)
Severino abre el telón del Teatro Principal y presenta el canal; el reparto de las películas sale a escena.
Concatena el núcleo, el motor, los personajes, el teatro (mapas/src) y la utilería y la partitura de «¡Tic, tac, talento!»
(sin su montaje, 60_pelicula.js), el megáfono y la claqueta de «¡Corten!» y src/*.js; comprueba la sintaxis con node --check."""
import os, sys, subprocess
here = os.path.dirname(os.path.abspath(__file__)); HW = os.path.abspath(os.path.join(here, '..'))
def rd(*p): return open(os.path.join(HW, *p), encoding='utf-8').read() + '\n'
def mods(*p, skip=()): d = os.path.join(HW, *p); return [os.path.join(*p, f) for f in sorted(os.listdir(d)) if f.endswith('.js') and f[:2].isdigit() and f not in skip]
PRESTADOS = [os.path.join('vapor-y-bit', 'src', '40_calle.js')] + \
    [os.path.join('graznar', 'src', f) for f in ('10_util.js', '26_utileria.js', '30_insertos.js', '55_partitura.js')] + \
    [os.path.join('tiembla-fermin', 'src', f) for f in ('10_noche.js', '11_casona.js', '12_salas.js', '41_piano.js', '55_partitura.js')] + \
    [os.path.join('alcalde', 'src', '10_extra.js'), os.path.join('nada-dos-veces', 'src', '10_extra.js')]
def main():
    parts = [os.path.join('laboratorio', 'src', '01_base.js')] + mods('escenarios', 'src') + [os.path.join('personajes', 'src', 'elenco.js'), os.path.join('marcas', 'src', 'marcas.js')] + PRESTADOS + mods('mapas', 'src') \
        + mods('tictac', 'src', skip=('60_pelicula.js',)) + [os.path.join('presentacion', 'src', '00_previo.js'), os.path.join('corten', 'src', '10_cosas.js')] + mods('presentacion', 'src', skip=('00_previo.js',))
    js = ''.join(rd(p) for p in parts)
    os.makedirs(os.path.join(here, 'dist'), exist_ok=True)
    jp = os.path.join(here, 'dist', '_all.js'); open(jp, 'w', encoding='utf-8').write(js)
    r = subprocess.run(['node', '--check', jp], capture_output=True, text=True)
    if r.returncode: print(r.stderr[:3000]); sys.exit(1)
    shell = open(os.path.join(here, 'src', 'shell.html'), encoding='utf-8').read(); out = shell.replace('/*__JS__*/', js)
    full = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + out.replace('<!--BODY-->', '</head><body>') + '</body></html>'
    open(os.path.join(here, 'dist', 'almagre-studios.html'), 'w', encoding='utf-8').write(full)
    open(os.path.join(here, 'dist', 'almagre-studios-artifact.html'), 'w', encoding='utf-8').write(out.replace('<!--BODY-->', ''))
    os.remove(jp); print('ok', round(len(full) / 1e6, 2), 'MB ·', len(parts), 'módulos')
main()
