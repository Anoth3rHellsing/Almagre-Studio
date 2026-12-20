"""Las miniaturas de «Panorama para mordisquear» (la del episodio, 16:9, y la del short, 9:16), dibujadas con el motor de la película.
uso:  python build.py [--tag X]  → dist/miniaturas[-X].html (+ -artifact.html); se abren con ?mini=ep o ?mini=short
      node pruebas/exportar.js    → dist/*.png y *.jpg (1280×720 y 1080×1920)
La lista de módulos es la del short (la película entera menos su montaje) + src/50_miniaturas.js en lugar del short;
su guion hablado entra renombrado (DLG_PELI, LABELS_PELI) y las miniaturas no llevan diálogo."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import J, construir, mods, parche_peli_base


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='miniaturas',
        desde='sin-tiempo-para-marchitarse',
        parches=parche_peli_base('panorama-para-mordisquear', 'las miniaturas no llevan diálogo'),
        dlg_regex={J('panorama-para-mordisquear', 'src', f): 'DLG_PELI' for f in ('30_comun.js', '56_final.js', '65_musica.js')},
        film=mods('panorama-para-mordisquear', 'src', sin=('70_pelicula.js',)) + [J('panorama-para-mordisquear-miniaturas', 'src', '50_miniaturas.js')],
    )
