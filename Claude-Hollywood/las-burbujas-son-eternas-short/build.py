"""¿Un pato flota en agua con gas? · el short de «Las burbujas son eternas», compuesto en vertical (9:16) con las escenas de la película.
uso:  python build.py  → dist/las-burbujas-son-eternas-short.html (+ -artifact.html)
La película entera menos su montaje (70_pelicula.js); su guion hablado entra con DLG y LABELS renombrados (DLG_PELI, LABELS_PELI) para que el short tenga los suyos.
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
        salida='las-burbujas-son-eternas-short',
        parches=parche_peli_base(
            'las-burbujas-son-eternas',
            'el del short: lo rellena src/50_short.js (aquí, porque hay escenas que consultan los diálogos al cargar)',
        ),
        film=base_t2() + mods('las-burbujas-son-eternas', 'src', sin=('70_pelicula.js',)) + mods('las-burbujas-son-eternas-short', 'src'),
    )
