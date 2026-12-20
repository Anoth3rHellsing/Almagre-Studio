"""Las goteras son eternas (Ramiro 10, episodio 27) · construye la película en un solo HTML (todo es código: dibujo y sonido).
uso:  python build.py  → dist/las-goteras-son-eternas.html (+ -artifact.html)
Lo mismo que «El pato que me amó» (motor, elenco, decorados de toda la temporada, «De molde», las cosas de A.L.M.A. de «¡Protesto!»,
las de «Gotea otro día» y todo «El pato que me amó» menos su guion y su montaje: Doña Clavija, los teléfonos, la música)
+ src/*.js (el fuego, el estanque seco, el búnker de la Planta −50, la gota quemada, las escenas y la música de este episodio)."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import J, construir, mods, prestados_t1


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='las-goteras-son-eternas',
        prestados=prestados_t1(sin=(J('agua-pasada', 'src', '61_lucha.js'),)),
        film=(
            mods('de-molde', 'src', sin=('06_dialogos.js', '70_pelicula.js'))
            + [J('protesto', 'src', '32_alma.js'), J('gotea-otro-dia', 'src', '20_cosas.js')]
            + mods('el-pato-que-me-amo', 'src', sin=('07_dialogos.js', '70_pelicula.js'))
            + mods('goteras-eternas', 'src')
        ),
    )
