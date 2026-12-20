"""¿Y si la figurita del roscón abre los ojos? · el short de «Roscón Royale», compuesto en vertical (9:16) con las escenas de la película.
uso:  python build.py  → dist/roscon-royale-short.html (+ -artifact.html)
La película entera menos su montaje (70_pelicula.js); su guion hablado entra con DLG y LABELS renombrados (DLG_PELI, LABELS_PELI) para que
el short tenga los suyos. La lista de módulos es la de roscon-royale/build.py + src/50_short.js."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import J, construir, mods, parche_peli_base


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='roscon-royale-short',
        desde='las-burbujas-son-eternas',
        parches={
            **parche_peli_base(
                'roscon-royale',
                'el del short: lo rellena src/50_short.js (aquí, porque hay escenas que consultan los diálogos al cargar)',
            ),
            J('roscon-royale', 'src', '20_cosas.js'): [
                ('if (a < 0 || a > 1.6) return; const k = insK(), ent', 'if (a < 0 || a > 1.6) return; const k = decKRS(), ent'),
                ('ctx.translate(W / 2, H * .37 + (1 - sal) * 14 * k)', 'ctx.translate(W / 2, decYRS() + (1 - sal) * 14 * k)'),
            ],
        },
        film=mods('roscon-royale', 'src', sin=('70_pelicula.js',)) + mods('roscon-royale-short', 'src'),
    )
