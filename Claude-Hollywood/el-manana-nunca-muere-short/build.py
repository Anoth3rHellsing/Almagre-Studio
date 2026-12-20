"""¿Y si ya no manda nadie… y siguen yendo? · el short de «El mañana nunca muere», compuesto en vertical (9:16) con las escenas de la película.
uso:  python build.py [--tag X]  → dist/el-manana-nunca-muere-short[-X].html (+ -artifact.html)
La película entera menos su montaje (70_pelicula.js); su guion hablado entra con DLG y LABELS renombrados (DLG_PELI, LABELS_PELI) para que
el short tenga los suyos. La lista de módulos es la de el-manana-nunca-muere/build.py + src/50_short.js."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import construir, mods, parche_peli_base


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='el-manana-nunca-muere-short',
        desde='roscon-royale',
        parches=parche_peli_base('el-manana-nunca-muere', 'el del short: lo rellena src/50_short.js'),
        film=mods('el-manana-nunca-muere', 'src', sin=('70_pelicula.js',)) + mods('el-manana-nunca-muere-short', 'src'),
    )
