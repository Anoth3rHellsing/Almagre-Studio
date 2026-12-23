"""Vive y deja arder (Ramiro 11, episodio 28) · construye la película en un solo HTML (todo es código: dibujo y sonido).
uso:  python build.py  → dist/vive-y-deja-arder.html (+ -artifact.html)
Lo mismo que «El pato que me amó» (motor, elenco, decorados de toda la temporada, «De molde», las cosas de A.L.M.A. de «¡Protesto!»,
las de «Gotea otro día», «El pato que me amó» menos su guion y su montaje) + «Las goteras son eternas» menos su guion y su montaje
(el fuego, el estanque de diciembre, el búnker, la gota quemada, el motivo del Octavo) + las ayudas de la pelea de «Agua pasada» (61_lucha.js)
+ src/*.js (el Octavo y el Incendio, el árbol, las velas, la llama piloto, las escenas y la música de este episodio)."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import J, construir, mods


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='vive-y-deja-arder',
        film=(
            mods('de-molde', 'src', sin=('06_dialogos.js', '70_pelicula.js'))
            + [J('protesto', 'src', '32_alma.js'), J('gotea-otro-dia', 'src', '20_cosas.js')]
            + mods('el-pato-que-me-amo', 'src', sin=('07_dialogos.js', '70_pelicula.js'))
            + mods('goteras-eternas', 'src', sin=('07_dialogos.js', '70_pelicula.js'))
            + mods('vive-y-deja-arder', 'src')
        ),
    )
