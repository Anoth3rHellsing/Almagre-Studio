"""Las miniaturas de «Las burbujas son eternas» (el episodio, 16:9, y su short, 9:16), dibujadas con el motor y los decorados de la película.
uso:  python build.py  → dist/miniaturas.html   y   node pruebas/exportar.js  → dist/miniatura-episodio.png/.jpg y dist/miniatura-short.png/.jpg
La página dibuja un solo cuadro: ?mini=ep (horizontal) o ?mini=short (vertical). Es la película entera menos su montaje (70_pelicula.js), como el short;
su guion hablado entra renombrado (DLG_PELI, LABELS_PELI) y las miniaturas no llevan diálogo.
Lo mismo que «El pato que me amó» (motor, elenco, decorados de toda la temporada, de-molde/src sin su guion ni su montaje, el A.L.M.A. de
«¡Protesto!», las cosas de «Gotea otro día») + Doña Clavija y las cosas de «El pato que me amó» (10_clavija.js, 20_cosas.js: la centralita,
el enchufe, el paraguas verde, el pato empapado) + las ayudas de la pelea de «Agua pasada» (61_lucha.js: luchador, ono, hudBarra, hudContinue)
+ src/*.js (el Conde Burbuja, las burbujas, el Club, el cielo y la bandeja del Gran Sifón, las escenas, la música)."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import base_t2, construir, mods, parche_peli_base


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='miniaturas',
        artifact=False,
        parches=parche_peli_base(
            'las-burbujas-son-eternas',
            'las miniaturas no llevan diálogo (aquí, porque hay escenas que consultan los diálogos al cargar)',
        ),
        film=base_t2() + mods('las-burbujas-son-eternas', 'src', sin=('70_pelicula.js',)) + mods('las-burbujas-son-eternas-miniaturas', 'src'),
    )
