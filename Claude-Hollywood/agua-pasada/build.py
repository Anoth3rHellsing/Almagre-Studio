"""Agua pasada · construye la película en un solo HTML (todo es código: dibujo y sonido).
uso:  python build.py  → dist/agua-pasada.html (+ -artifact.html para publicar)
Concatena: laboratorio/src/01_base.js (núcleo) + escenarios/src/*.js (motor estándar) + personajes y marcas
+ la calle de «Entre el Vapor y el Bit», la utilidad, el cuartel, la utilería y la partitura de «Licencia para graznar», la cafetería Molienda de «¿Para llevar?»
y la utilería de «Un alcalde de copa», «Solo se nada dos veces» y «Algo que traer» (actor, alturas, cámaras) + el cine, los insertos y la música de «El Juramento Roto en Almagre»
+ la utilería y la partitura de «¡Corten!» (megáfono, encuadres, hilo musical) + Ciudad Rejilla de «Frecuencia Medialuna» (torres, carteles, oficinas, coches)
+ la utilería y los decorados de «Fermín, sin sustos» (Rejilla de día y de noche, la oficina, el autobús de la línea 7)
+ la utilería, los decorados y la partitura de «Desde Rejilla con amor» (el paraguas de Lina, la sala de la Junta, su tema, el vals) (sin tocarlos)
+ Don Caudal y su bóveda de «El Pato de Oro», la escarcha y el hielo de Témpano de «Al servicio secreto del estanque», cubos, montículos y la cadena de «¡A la playa!» + las zonas compartidas (mapas/src) + src/*.js (la película),
comprueba la sintaxis con node --check y mete el JS en src/shell.html."""
import os, sys, subprocess
here = os.path.dirname(os.path.abspath(__file__)); HW = os.path.abspath(os.path.join(here, '..'))
def rd(*p): return open(os.path.join(HW, *p), encoding='utf-8').read() + '\n'
def mods(*p): d = os.path.join(HW, *p); return [os.path.join(*p, f) for f in sorted(os.listdir(d)) if f.endswith('.js') and f[:2].isdigit()]
PRESTADOS = [os.path.join('vapor-y-bit', 'src', '40_calle.js')] + \
    [os.path.join('graznar', 'src', f) for f in ('10_util.js', '20_cuartel.js', '26_utileria.js', '30_insertos.js', '55_partitura.js')] + \
    [os.path.join('para-llevar', 'src', '10_molienda.js'), os.path.join('alcalde', 'src', '10_extra.js'), os.path.join('nada-dos-veces', 'src', '10_extra.js'), os.path.join('algo-que-traer', 'src', '10_cosas.js')] + \
    [os.path.join('juramento-almagre', 'comun', f) for f in ('30_cine.js', '35_insertos.js', '40_musica.js')] + \
    [os.path.join('corten', 'src', f) for f in ('10_cosas.js', '59_musica.js')] + [os.path.join('medialuna', 'src', f) for f in ('20_rejilla.js', '26_ciudad.js')] + \
    [os.path.join('sin-sustos', 'src', f) for f in ('10_cosas.js', '20_sets.js', '65_musica.js')] + \
    [os.path.join('desde-rejilla', 'src', f) for f in ('10_cosas.js', '65_musica.js')] + \
    [os.path.join('desde-rejilla', 'src', '20_sets.js'), os.path.join('tiembla-fermin', 'src', '12_salas.js')] + \
    [os.path.join('pato-de-oro', 'src', f) for f in ('05_reparto.js', '10_cosas.js', '20_boveda.js', '65_musica.js')] + [os.path.join('servicio-secreto', 'src', '10_cosas.js')] + \
    [os.path.join('a-la-playa', 'src', f) for f in ('10_cosas.js', '20_castillos.js')]
def main():
    parts = [os.path.join('laboratorio', 'src', '01_base.js')] + mods('escenarios', 'src') + [os.path.join('personajes', 'src', 'elenco.js'), os.path.join('marcas', 'src', 'marcas.js')] + PRESTADOS + mods('mapas', 'src') + mods('agua-pasada', 'src')
    js = ''.join(rd(p) for p in parts)
    os.makedirs(os.path.join(here, 'dist'), exist_ok=True)
    jp = os.path.join(here, 'dist', '_all.js'); open(jp, 'w', encoding='utf-8').write(js)
    r = subprocess.run(['node', '--check', jp], capture_output=True, text=True)
    if r.returncode: print(r.stderr[:3000]); sys.exit(1)
    shell = open(os.path.join(here, 'src', 'shell.html'), encoding='utf-8').read(); out = shell.replace('/*__JS__*/', js)
    full = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + out.replace('<!--BODY-->', '</head><body>') + '</body></html>'
    open(os.path.join(here, 'dist', 'agua-pasada.html'), 'w', encoding='utf-8').write(full)
    open(os.path.join(here, 'dist', 'agua-pasada-artifact.html'), 'w', encoding='utf-8').write(out.replace('<!--BODY-->', ''))
    os.remove(jp); print('ok', round(len(full) / 1e6, 2), 'MB ·', len(parts), 'módulos')
main()
