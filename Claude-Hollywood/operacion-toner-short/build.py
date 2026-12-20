"""Ramiro contra su fotocopia · el short de «Operación Tóner», compuesto en vertical (9:16) con las escenas de la película.
uso:  python build.py [--tag X]  → dist/operacion-toner-short[-X].html (+ -artifact.html)
La película entera menos su montaje (70_pelicula.js); su guion hablado entra con DLG y LABELS renombrados (DLG_PELI, LABELS_PELI) para que
el short tenga los suyos, y los módulos de la película que miraban su guion (DLG) pasan a mirar DLG_PELI. La lista de módulos es la de
operacion-toner/build.py + src/50_short.js. Los insertos de pantalla de la película miden por el alto (insK): aquí miden por el ancho
(insKSS, ver INSK)."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import J, construir, mods, parche_peli_base


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='operacion-toner-short',
        desde='solo-para-tus-votos',
        parches={
            **parche_peli_base('operacion-toner', 'el del short: lo rellena src/50_short.js'),
            J('operacion-toner', 'src', '10_duelo.js'): [
                (
                    'const k = insK(), px = Math.max(2, Math.round(H / 300)), mx = W * .035, ic = 58 * k, hb = 22 * k, y0 = H * .1,',
                    'const k = insK(), px = Math.max(2, Math.round(W / 400)), mx = W * .035, ic = 58 * k, hb = 22 * k, y0 = H * .062,',
                ),
            ],
        },
        dlg_regex={J('operacion-toner', 'src', f): 'DLG_PELI' for f in ('30_comun.js', '54_duelo.js', '56_final.js')},
        insk=[J('solo-para-tus-votos', 'src', f) for f in ('20_copia.js', '22_urnas.js', '50_inicio.js', '52_candidatos.js', '56_urna.js', '58_final.js')] + [J('operacion-toner', 'src', f) for f in ('10_duelo.js', '20_plastico.js', '50_inicio.js', '56_final.js')],
        film=mods('operacion-toner', 'src', sin=('70_pelicula.js',)) + mods('operacion-toner-short', 'src'),
    )
