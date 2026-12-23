"""Las miniaturas de «Operación Tóner» (el episodio, 16:9, y su short, 9:16), dibujadas con el motor y los dibujos de la película.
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
        desde='solo-para-tus-votos',
        parches={
            **parche_peli_base('operacion-toner', 'las miniaturas no llevan diálogo'),
            J('operacion-toner', 'src', '10_duelo.js'): [
                (
                    'const k = insK(), px = Math.max(2, Math.round(H / 300)), mx = W * .035, ic = 58 * k, hb = 22 * k, y0 = H * .1,',
                    'const k = insK(), px = Math.max(2, Math.round(W / 400)), mx = W * .035, ic = 58 * k, hb = 22 * k, y0 = H * .062,',
                ),
            ],
        },
        dlg_regex={J('operacion-toner', 'src', f): 'DLG_PELI' for f in ('30_comun.js', '54_duelo.js', '56_final.js')},
        insk=[J('solo-para-tus-votos', 'src', f) for f in ('20_copia.js', '22_urnas.js', '50_inicio.js', '52_candidatos.js', '56_urna.js', '58_final.js')] + [J('operacion-toner', 'src', f) for f in ('10_duelo.js', '20_plastico.js', '50_inicio.js', '56_final.js')],
        film=mods('operacion-toner', 'src', sin=('70_pelicula.js',)) + mods('operacion-toner-miniaturas', 'src'),
    )
