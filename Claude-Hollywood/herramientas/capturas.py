"""Captura fotogramas de una película en modo prueba (?t=) y, opcionalmente, mide el coste por fotograma.
Uso:  python capturas.py ruta/pelicula.html prefijo 12 40.5 88 [--perf] [--w 1600 --h 900]
Sale prefijo_012.0.png, prefijo_040.5.png… Espera a window.__ready y salta con window.__seek(t); --perf usa window.__perf(t).
Oculta el botón, la barra de progreso y la ayuda del reproductor (#play, .prog, .hint).
Requiere Playwright: de Python (pip install playwright  y  playwright install chromium) o, si no está, el de Node (ver navegador.py)."""
import sys
from navegador import Pagina, url_de, MEDIR
def main():
    a = sys.argv[1:]; w, h = 1600, 900
    if '--w' in a: i = a.index('--w'); w = int(a[i + 1]); del a[i:i + 2]
    if '--h' in a: i = a.index('--h'); h = int(a[i + 1]); del a[i:i + 2]
    perf = '--perf' in a; a = [x for x in a if not x.startswith('--')]
    if len(a) < 3: sys.exit(__doc__)
    ruta, pre, ts = a[0], a[1], [float(x) for x in a[2:]]
    with Pagina(w, h) as pg:
        pg.goto(url_de(ruta, '?t=%s' % ts[0])); pg.esperar()
        # fuera el botón, la barra y la ayuda del reproductor: la captura es solo la película
        pg.evaluar("() => { const s = document.createElement('style'); s.textContent = '#play, .prog, .hint { display: none !important; }'; document.head.appendChild(s); }")
        for t in ts:
            pg.evaluar('t => window.__seek(t)', t)
            f = '%s_%05.1f.png' % (pre, t); pg.captura(f); linea = f
            if perf:
                m = pg.evaluar(MEDIR, t)
                linea += '  ms/fotograma (CPU): ' + ('mediana %.1f · máx %.1f' % (m['med'], m['max']) if m else 'sin __perf')
            print(linea)
        for l in pg.registros()[:20]: print(l)
main()
