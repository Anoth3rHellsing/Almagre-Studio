"""Un alcalde de copa · construye la película en un solo HTML (todo es código: dibujo y sonido).
uso:  python build.py  → dist/un-alcalde-de-copa.html (+ -artifact.html para publicar)
Concatena: laboratorio/src/01_base.js (núcleo) + escenarios/src/*.js (motor estándar) + personajes y marcas
+ la calle y el parque de «Entre el Vapor y el Bit», Molienda de «¿Para llevar?», Rejilla, el hotel, la ciudad,
los insertos y los instrumentos de «Frecuencia Medialuna» (sin tocarlos) + las zonas compartidas (mapas/src) + src/*.js (la película),
comprueba la sintaxis con node --check y mete el JS en src/shell.html."""
import os, sys, subprocess
here = os.path.dirname(os.path.abspath(__file__)); HW = os.path.abspath(os.path.join(here, '..'))
def rd(*p): return open(os.path.join(HW, *p), encoding='utf-8').read() + '\n'
def mods(*p): d = os.path.join(HW, *p); return [os.path.join(*p, f) for f in sorted(os.listdir(d)) if f.endswith('.js') and f[:2].isdigit()]
PRESTADOS = [os.path.join('vapor-y-bit', 'src', f) for f in ('40_calle.js', '43_parque.js', '44_escena3.js')] + [os.path.join('para-llevar', 'src', '10_molienda.js')] + \
    [os.path.join('medialuna', 'src', f) for f in ('10_util.js', '20_rejilla.js', '24_bus_hotel.js', '25_vestibulo.js', '26_ciudad.js', '30_insertos.js', '55_partitura.js')]
def main():
    parts = [os.path.join('laboratorio', 'src', '01_base.js')] + mods('escenarios', 'src') + [os.path.join('personajes', 'src', 'elenco.js'), os.path.join('marcas', 'src', 'marcas.js')] + PRESTADOS + mods('mapas', 'src') + mods('alcalde', 'src')
    js = ''.join(rd(p) for p in parts)
    os.makedirs(os.path.join(here, 'dist'), exist_ok=True)
    jp = os.path.join(here, 'dist', '_all.js'); open(jp, 'w', encoding='utf-8').write(js)
    r = subprocess.run(['node', '--check', jp], capture_output=True, text=True)
    if r.returncode: print(r.stderr[:3000]); sys.exit(1)
    shell = open(os.path.join(here, 'src', 'shell.html'), encoding='utf-8').read(); out = shell.replace('/*__JS__*/', js)
    full = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + out.replace('<!--BODY-->', '</head><body>') + '</body></html>'
    open(os.path.join(here, 'dist', 'un-alcalde-de-copa.html'), 'w', encoding='utf-8').write(full)
    open(os.path.join(here, 'dist', 'un-alcalde-de-copa-artifact.html'), 'w', encoding='utf-8').write(out.replace('<!--BODY-->', ''))
    os.remove(jp); print('ok', round(len(full) / 1e6, 2), 'MB ·', len(parts), 'módulos')
main()
