"""El Juramento Roto (en el Cine de Almagre) · construye un episodio (o los tres) en un solo HTML.
uso:  python build.py 1 | 2 | 3 | todos   → dist/juramento-epN.html (+ -artifact.html para publicar)
Concatena: laboratorio/src/01_base.js (núcleo) + escenarios/src/*.js (motor estándar) + personajes y marcas
+ lo prestado de otras películas (utilidad, insertos y partitura de «Licencia para graznar»; utilería de «Un alcalde de copa» y «Solo se nada dos veces»;
la calle, el cuartel, la utilería y la cafetería que esos módulos esperan) + las zonas compartidas de Almagre (mapas/src, por el Teatro Principal)
+ comun/*.js (el mundo de la Academia Cirial, la magia, el cine y la música de la serie) + epN/*.js (el episodio),
comprueba la sintaxis con node --check y mete el JS en epN/shell.html."""
import os, sys, subprocess
here = os.path.dirname(os.path.abspath(__file__)); HW = os.path.abspath(os.path.join(here, '..'))
def rd(*p): return open(os.path.join(HW, *p), encoding='utf-8').read() + '\n'
def mods(*p): d = os.path.join(HW, *p); return [os.path.join(*p, f) for f in sorted(os.listdir(d)) if f.endswith('.js') and f[:2].isdigit()]
PRESTADOS = [os.path.join('vapor-y-bit', 'src', '40_calle.js')] + \
    [os.path.join('graznar', 'src', f) for f in ('10_util.js', '20_cuartel.js', '26_utileria.js', '30_insertos.js', '55_partitura.js')] + \
    [os.path.join('para-llevar', 'src', '10_molienda.js'), os.path.join('alcalde', 'src', '10_extra.js'), os.path.join('nada-dos-veces', 'src', '10_extra.js')]
def build(n):
    ep = 'ep%d' % n
    parts = [os.path.join('laboratorio', 'src', '01_base.js')] + mods('escenarios', 'src') + [os.path.join('personajes', 'src', 'elenco.js'), os.path.join('marcas', 'src', 'marcas.js')] + PRESTADOS + mods('mapas', 'src') + mods('juramento-almagre', 'comun') + mods('juramento-almagre', ep)
    js = ''.join(rd(p) for p in parts)
    os.makedirs(os.path.join(here, 'dist'), exist_ok=True)
    jp = os.path.join(here, 'dist', '_all%d.js' % n); open(jp, 'w', encoding='utf-8').write(js)
    r = subprocess.run(['node', '--check', jp], capture_output=True, text=True)
    if r.returncode: print(r.stderr[:3000]); sys.exit(1)
    shell = open(os.path.join(here, ep, 'shell.html'), encoding='utf-8').read(); out = shell.replace('/*__JS__*/', js)
    full = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + out.replace('<!--BODY-->', '</head><body>') + '</body></html>'
    name = 'juramento-ep%d' % n
    open(os.path.join(here, 'dist', name + '.html'), 'w', encoding='utf-8').write(full)
    open(os.path.join(here, 'dist', name + '-artifact.html'), 'w', encoding='utf-8').write(out.replace('<!--BODY-->', ''))
    os.remove(jp); print(name, 'ok', round(len(full) / 1e6, 2), 'MB ·', len(parts), 'módulos')
arg = sys.argv[1] if len(sys.argv) > 1 else '1'
for n in ([1, 2, 3] if arg == 'todos' else [int(arg)]):
    if os.path.isdir(os.path.join(here, 'ep%d' % n)) and any(f.endswith('.js') for f in os.listdir(os.path.join(here, 'ep%d' % n))): build(n)
