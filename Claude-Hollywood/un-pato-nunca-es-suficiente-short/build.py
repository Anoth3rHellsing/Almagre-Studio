"""Medio pueblo se disfraza de él · el short de «Un pato nunca es suficiente», compuesto en vertical (9:16) con las escenas de la película.
uso:  python build.py [--tag X]  → dist/un-pato-nunca-es-suficiente-short[-X].html (+ -artifact.html)
La película entera menos su montaje (70_pelicula.js); su guion hablado entra con DLG y LABELS renombrados (DLG_PELI, LABELS_PELI) para que
el short tenga los suyos, y los módulos de la película que miraban su guion (DLG) pasan a mirar DLG_PELI. La lista de módulos es la de
un-pato-nunca-es-suficiente/build.py + src/50_short.js. Los insertos de pantalla de la película miden por el alto (insK): aquí miden por el
ancho (insKSS, ver INSK)."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import J, construir, mods, parche_peli_base


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='un-pato-nunca-es-suficiente-short',
        desde='operacion-toner',
        parches=parche_peli_base('un-pato-nunca-es-suficiente', 'el del short: lo rellena src/50_short.js'),
        dlg_regex={J('un-pato-nunca-es-suficiente', 'src', '30_comun.js'): 'DLG_PELI'},
        insk=[J('un-pato-nunca-es-suficiente', 'src', f) for f in ('10_patos.js', '50_inicio.js', '56_final.js')],
        film=mods('un-pato-nunca-es-suficiente', 'src', sin=('70_pelicula.js',)) + mods('un-pato-nunca-es-suficiente-short', 'src'),
    )
