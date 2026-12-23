"""El pato que me amó (Ramiro 9, episodio 26) · construye la película en un solo HTML (todo es código: dibujo y sonido).
uso:  python build.py  → dist/el-pato-que-me-amo.html (+ -artifact.html)
Lo mismo que «De molde» (motor, elenco, decorados de toda la temporada) + de-molde/src sin su guion ni su montaje (Cícero y sus hijos,
la imprenta, las calles, los insertos, la radio, el vals de los tipos) + las cosas de A.L.M.A. de «¡Protesto!» (32_alma.js)
+ las cosas de «Gotea otro día» que sirven aquí (20_cosas.js: la furgoneta y el coche de Headline & Cover, las onomatopeyas)
+ src/*.js (Doña Clavija, la cabina, los teléfonos, las escenas, la música)."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import J, construir, mods, prestados_t1


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='el-pato-que-me-amo',
        prestados=prestados_t1(sin=(J('agua-pasada', 'src', '61_lucha.js'),)),
        film=(
            mods('de-molde', 'src', sin=('06_dialogos.js', '70_pelicula.js'))
            + [J('protesto', 'src', '32_alma.js'), J('gotea-otro-dia', 'src', '20_cosas.js')]
            + mods('el-pato-que-me-amo', 'src')
        ),
    )
