"""Las burbujas son eternas (Ramiro 10, episodio 27) · construye la película en un solo HTML (todo es código: dibujo y sonido).
uso:  python build.py  → dist/las-burbujas-son-eternas.html (+ -artifact.html)
Lo mismo que «El pato que me amó» (motor, elenco, decorados de toda la temporada, de-molde/src sin su guion ni su montaje, el A.L.M.A. de
«¡Protesto!», las cosas de «Gotea otro día») + Doña Clavija y las cosas de «El pato que me amó» (10_clavija.js, 20_cosas.js: la centralita,
el enchufe, el paraguas verde, el pato empapado) + las ayudas de la pelea de «Agua pasada» (61_lucha.js: luchador, ono, hudBarra, hudContinue)
+ src/*.js (el Conde Burbuja, las burbujas, el Club, el cielo y la bandeja del Gran Sifón, las escenas, la música)."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import base_t2, construir, mods


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='las-burbujas-son-eternas',
        film=base_t2() + mods('las-burbujas-son-eternas', 'src'),
    )
