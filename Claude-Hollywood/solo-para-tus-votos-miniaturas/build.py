"""Las miniaturas de «Solo para tus votos» (el episodio, 16:9, y su short, 9:16), dibujadas con el motor y los dibujos de la película.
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
        desde='el-manana-nunca-muere',
        parches={
            **parche_peli_base('solo-para-tus-votos', 'las miniaturas no llevan diálogo'),
            J('solo-para-tus-votos', 'src', '30_comun.js'): [
                ("for (const d of DLG) if (d.who === 'megafonia')", "for (const d of DLG_PELI) if (d.who === 'megafonia')"),
                ("const L = DLG.filter(d => d.who === 'duplex')", "const L = DLG_PELI.filter(d => d.who === 'duplex')"),
                ("const d = DLG.filter(q => q.who === 'duplex'", "const d = DLG_PELI.filter(q => q.who === 'duplex'"),
            ],
            J('solo-para-tus-votos', 'src', '50_inicio.js'): [
                ("'#dff4ff', { y: .15, size: 66 }", "'#dff4ff', { y: .15, size: 66 * Math.max(1, H / W * 16 / 9) }"),
            ],
            J('solo-para-tus-votos', 'src', '52_candidatos.js'): [
                ('sello: 0, w: 440, y: .59 }', 'sello: 0, w: 520, y: .81 }'),
            ],
        },
        insk=[J('solo-para-tus-votos', 'src', f) for f in ('20_copia.js', '22_urnas.js', '50_inicio.js', '52_candidatos.js', '56_urna.js', '58_final.js')],
        film=mods('solo-para-tus-votos', 'src', sin=('70_pelicula.js',)) + mods('solo-para-tus-votos-miniaturas', 'src'),
    )
