"""Las miniaturas de «El mañana nunca muere» (el episodio, 16:9, y su short, 9:16), dibujadas con el motor y los dibujos de la película.
uso:  python build.py  → dist/miniaturas.html   y   node pruebas/exportar.js  → dist/miniatura-episodio.png/.jpg y dist/miniatura-short.png/.jpg
La página dibuja un solo cuadro: ?mini=ep (horizontal) o ?mini=short (vertical). Es la película entera menos su montaje (70_pelicula.js), como el short;
su guion hablado entra renombrado (DLG_PELI, LABELS_PELI) y las miniaturas no llevan diálogo."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import construir, mods, parche_peli_base


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='miniaturas',
        artifact=False,
        desde='roscon-royale',
        parches=parche_peli_base('el-manana-nunca-muere', 'las miniaturas no llevan diálogo'),
        film=mods('el-manana-nunca-muere', 'src', sin=('70_pelicula.js',)) + mods('el-manana-nunca-muere-miniaturas', 'src'),
    )
