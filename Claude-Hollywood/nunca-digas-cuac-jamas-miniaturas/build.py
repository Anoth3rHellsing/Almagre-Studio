"""Las miniaturas de «Nunca digas cuac jamás» (la del episodio, 16:9, y la del short, 9:16), dibujadas con el motor de la película.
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
        desde='un-pato-nunca-es-suficiente',
        parches=parche_peli_base('nunca-digas-cuac-jamas', 'las miniaturas no llevan diálogo'),
        dlg_regex={J('nunca-digas-cuac-jamas', 'src', f): 'DLG_PELI' for f in ('30_comun.js', '52_registro.js', '65_musica.js')},
        insk=[J('nunca-digas-cuac-jamas', 'src', f) for f in ('10_registro.js', '50_inicio.js', '52_registro.js', '56_final.js')],
        film=mods('nunca-digas-cuac-jamas', 'src', sin=('70_pelicula.js',)) + [J('nunca-digas-cuac-jamas-miniaturas', 'src', '50_miniaturas.js')],
    )
