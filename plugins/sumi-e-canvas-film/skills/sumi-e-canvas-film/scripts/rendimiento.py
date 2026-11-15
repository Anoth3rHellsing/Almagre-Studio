"""Coste de CPU por fotograma en varios instantes (sin GPU real: sirve para comparar y para encontrar picos).
Uso:  python rendimiento.py ruta/pelicula.html 30 90 175 420
Espera a window.__ready, salta con window.__seek(t) y mide con window.__perf(t) (30 fotogramas: mediana y máximo en ms).
Ojo: la primera medición puede llevar un pico de calentamiento; repite el instante si sale alto.
Requiere Playwright: de Python (pip install playwright  y  playwright install chromium) o, si no está, el de Node (ver navegador.py)."""
import sys
from navegador import Pagina, url_de, MEDIR
def main():
    if len(sys.argv) < 3: sys.exit(__doc__)
    ts = [float(x) for x in sys.argv[2:]]
    with Pagina(1600, 900) as pg:
        pg.goto(url_de(sys.argv[1], '?t=%s' % ts[0])); pg.esperar()
        for t in ts:
            pg.evaluar('t => window.__seek(t)', t); m = pg.evaluar(MEDIR, t)
            print(t, 'sin __perf' if not m else 'mediana %.1f ms · máx %.1f ms' % (m['med'], m['max']))
        for l in pg.registros()[:20]: print(l)
main()
