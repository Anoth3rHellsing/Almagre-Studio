"""Prueba de audio: (1) dispara TODOS los eventos de la partitura con window.__audioTest() y recoge excepciones
(p. ej. una nota que falta en NOTE da un AudioParam no finito); (2) reproduce a saltos por la línea de tiempo.
Uso:  python audio.py ruta/pelicula.html [t1 t2 ...]      (sin tiempos: cada 15 s hasta FILM.DUR)
Espera a window.__ready, pulsa #play y salta con seekTo(t). Los motores antiguos (EV, #go, seek) siguen funcionando.
Requiere Playwright: de Python (pip install playwright  y  playwright install chromium) o, si no está, el de Node (ver navegador.py)."""
import sys
from navegador import Pagina, url_de
RUIDO = ('TUNNEL', 'Failed to load resource')   # avisos que no son del audio (túneles, fuentes sin red)
def main():
    if len(sys.argv) < 2: sys.exit(__doc__)
    with Pagina(960, 540, ['--autoplay-policy=no-user-gesture-required']) as pg:
        pg.goto(url_de(sys.argv[1])); pg.esperar()
        if pg.evaluar("typeof window.__audioTest === 'function'"):
            r = pg.evaluar('window.__audioTest()'); errs = r.get('errs') or []
            print('eventos', [r['n'] - len(errs), r['n'], ['%s: %s' % tuple(e) for e in errs[:10]]])
            boton = '#play'
        else:   # motores antiguos: partitura global EV = [{t, f}] y botón #go
            pg.clic('#go'); pg.pausa(500); boton = None
            print('eventos', pg.evaluar('()=>{const bad=[];let n=0;for(const e of EV){try{e.f();n++}catch(x){bad.push(e.t+": "+x.message)}};return [n,EV.length,bad.slice(0,10)]}'))
        pg.pausa(1500)
        dur = pg.evaluar("typeof FILM === 'object' && FILM.DUR || 600")
        ts = [float(x) for x in sys.argv[2:]] or [float(t) for t in range(0, int(dur), 15)]
        if boton: pg.clic(boton)
        for t in ts: pg.evaluar("t => typeof seekTo === 'function' ? seekTo(t) : seek(t)", t); pg.pausa(1200)
        errs = [l for l in pg.registros() if (l.startswith(('error:', 'ERR')) or l.startswith('warning: audio')) and not any(k in l for k in RUIDO)]
        print('estado', pg.evaluar('AU.ac && AU.ac.state'), 'errores', errs[:10])
main()
