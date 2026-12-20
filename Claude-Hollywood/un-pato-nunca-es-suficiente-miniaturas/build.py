"""Las miniaturas de «Un pato nunca es suficiente» (el episodio, 16:9, y su short, 9:16), dibujadas con el motor y los dibujos de la película.
uso:  python build.py  → dist/miniaturas.html   y   node pruebas/exportar.js  → dist/miniatura-episodio.png/.jpg y dist/miniatura-short.png/.jpg
La página dibuja un solo cuadro: ?mini=ep (horizontal) o ?mini=short (vertical). Es la película entera menos su montaje (70_pelicula.js), como el short;
su guion hablado entra renombrado (DLG_PELI, LABELS_PELI) y las miniaturas no llevan diálogo."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import J, construir, mods, parche_peli_base


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='miniaturas',
        artifact=False,
        desde='operacion-toner',
        parches=parche_peli_base('un-pato-nunca-es-suficiente', 'las miniaturas no llevan diálogo'),
        dlg_regex={J('un-pato-nunca-es-suficiente', 'src', '30_comun.js'): 'DLG_PELI'},
        insk=[J('un-pato-nunca-es-suficiente', 'src', f) for f in ('10_patos.js', '50_inicio.js', '56_final.js')],
        film=mods('un-pato-nunca-es-suficiente', 'src', sin=('70_pelicula.js',)) + mods('un-pato-nunca-es-suficiente-miniaturas', 'src'),
    )
