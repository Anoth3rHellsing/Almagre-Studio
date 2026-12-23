"""Hay un topo · el short de «Panorama para mordisquear», compuesto en vertical (9:16) con las escenas de la película.
uso:  python build.py [--tag X]  → dist/panorama-para-mordisquear-short[-X].html (+ -artifact.html)
La película entera menos su montaje (70_pelicula.js); su guion hablado entra con DLG y LABELS renombrados (DLG_PELI, LABELS_PELI) para que
el short tenga los suyos, y los módulos de la película que miraban su guion (DLG) pasan a mirar DLG_PELI. La lista de módulos es la de
panorama-para-mordisquear/build.py + src/50_short.js."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import J, construir, mods, parche_peli_base


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='panorama-para-mordisquear-short',
        desde='sin-tiempo-para-marchitarse',
        parches=parche_peli_base('panorama-para-mordisquear', 'el del short: lo rellena src/50_short.js'),
        dlg_regex={J('panorama-para-mordisquear', 'src', f): 'DLG_PELI' for f in ('30_comun.js', '56_final.js', '65_musica.js')},
        film=mods('panorama-para-mordisquear', 'src', sin=('70_pelicula.js',)) + [J('panorama-para-mordisquear-short', 'src', '50_short.js')],
    )
