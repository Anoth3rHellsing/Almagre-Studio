"""Su fotocopia se lo sabe todo · el short de «Nunca digas cuac jamás», compuesto en vertical (9:16) con las escenas de la película.
uso:  python build.py [--tag X]  → dist/nunca-digas-cuac-jamas-short[-X].html (+ -artifact.html)
La película entera menos su montaje (70_pelicula.js); su guion hablado entra con DLG y LABELS renombrados (DLG_PELI, LABELS_PELI) para que
el short tenga los suyos, y los módulos de la película que miraban su guion (DLG) pasan a mirar DLG_PELI. La lista de módulos es la de
nunca-digas-cuac-jamas/build.py + src/50_short.js. Los insertos de pantalla de la película miden por el alto (insK): aquí miden por el
ancho (insKSS, ver INSK)."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import J, construir, mods, parche_peli_base


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='nunca-digas-cuac-jamas-short',
        desde='un-pato-nunca-es-suficiente',
        parches=parche_peli_base('nunca-digas-cuac-jamas', 'el del short: lo rellena src/50_short.js'),
        dlg_regex={J('nunca-digas-cuac-jamas', 'src', f): 'DLG_PELI' for f in ('30_comun.js', '52_registro.js', '65_musica.js')},
        insk=[J('nunca-digas-cuac-jamas', 'src', f) for f in ('10_registro.js', '50_inicio.js', '52_registro.js', '56_final.js')],
        film=mods('nunca-digas-cuac-jamas', 'src', sin=('70_pelicula.js',)) + [J('nunca-digas-cuac-jamas-short', 'src', '50_short.js')],
    )
