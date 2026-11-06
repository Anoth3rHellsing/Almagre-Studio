"""Los Expedientes de Ramiro Lagos · ocho shorts verticales (9:16) con escenas de la saga, un HTML por película de origen.
uso:  python build.py [película…]   → dist/expedientes-<película>.html (+ -artifact.html para publicar)
      sin argumentos construye todas las películas que tengan su archivo en casos/ (las demás se saltan con un aviso).
Concatena la película entera sin tocarla (las mismas partes que su build.py: núcleo, motor, elenco, marcas, sus PRESTADOS,
mapas/ si los usa y su src/), después casos/<película>.js (los datos de sus expedientes) y src/80_expedientes.js (la capa común:
línea de tiempo, gancho, etiqueta, parpadeos, la tarjeta del archivo y su sonido); comprueba la sintaxis con node --check
y mete el JS en src/shell.html (9:16). La película se reencuadra en vertical sola (escenarios/src/25_vertical.js)."""
import os, sys, subprocess
here = os.path.dirname(os.path.abspath(__file__)); HW = os.path.abspath(os.path.join(here, '..'))
PELICULAS = {   # clave → carpeta de la película (los expedientes que trae, en casos/<clave>.js)
    'graznar': 'graznar', 'nada-dos-veces': 'nada-dos-veces', 'desde-rejilla': 'desde-rejilla', 'servicio-secreto': 'servicio-secreto',
    'planta-99': 'planta-99', 'pato-de-oro': 'pato-de-oro', 'agua-pasada': 'agua-pasada'}
def rd(*p): return open(os.path.join(HW, *p), encoding='utf-8').read() + '\n'
def mods(*p): d = os.path.join(HW, *p); return [os.path.join(*p, f) for f in sorted(os.listdir(d)) if f.endswith('.js') and f[:2].isdigit()]
def partes(carpeta):
    """las partes de la película, sacadas de su build.py: los PRESTADOS (exec del tramo entre PRESTADOS y def main) y si usa mapas/"""
    src = open(os.path.join(HW, carpeta, 'build.py'), encoding='utf-8').read(); ns = {'os': os, 'HW': HW, 'mods': mods}
    prest = []
    if 'PRESTADOS' in src: exec(src[src.index('PRESTADOS'):src.index('def main')], ns); prest = ns['PRESTADOS']
    mapas = mods('mapas', 'src') if "mods('mapas', 'src')" in src else []
    return [os.path.join('laboratorio', 'src', '01_base.js')] + mods('escenarios', 'src') + [os.path.join('personajes', 'src', 'elenco.js'), os.path.join('marcas', 'src', 'marcas.js')] + prest + mapas + mods(carpeta, 'src')
def construir(clave):
    carpeta = PELICULAS[clave]; caso = os.path.join(here, 'casos', clave + '.js')
    if not os.path.exists(caso): print(f'aviso: {clave} no tiene casos/{clave}.js; se salta'); return True
    parts = partes(carpeta)
    js = ''.join(rd(p) for p in parts) + open(caso, encoding='utf-8').read() + '\n' + open(os.path.join(here, 'src', '80_expedientes.js'), encoding='utf-8').read() + '\n'
    os.makedirs(os.path.join(here, 'dist'), exist_ok=True)
    jp = os.path.join(here, 'dist', f'_all-{clave}.js'); open(jp, 'w', encoding='utf-8').write(js)
    r = subprocess.run(['node', '--check', jp], capture_output=True, text=True)
    if r.returncode: print(clave + ':\n' + r.stderr[:3000]); return False
    os.remove(jp)
    shell = open(os.path.join(here, 'src', 'shell.html'), encoding='utf-8').read(); out = shell.replace('/*__JS__*/', js)
    full = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + out.replace('<!--BODY-->', '</head><body>') + '</body></html>'
    open(os.path.join(here, 'dist', f'expedientes-{clave}.html'), 'w', encoding='utf-8').write(full)
    open(os.path.join(here, 'dist', f'expedientes-{clave}-artifact.html'), 'w', encoding='utf-8').write(out.replace('<!--BODY-->', ''))
    print('ok', clave, round(len(full) / 1e6, 2), 'MB ·', len(parts) + 2, 'módulos'); return True
def main():
    pedidas = sys.argv[1:] or list(PELICULAS)
    malas = [p for p in pedidas if p not in PELICULAS]
    if malas: print('no conozco:', ', '.join(malas), '· películas:', ', '.join(PELICULAS)); sys.exit(2)
    if not all([construir(p) for p in pedidas]): sys.exit(1)
main()
