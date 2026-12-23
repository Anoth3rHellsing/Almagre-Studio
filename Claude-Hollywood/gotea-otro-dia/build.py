"""Gotea otro día (Ramiro 8, episodio 25) · construye la película en un solo HTML (todo es código: dibujo y sonido).
uso:  python build.py  → dist/gotea-otro-dia.html (+ -artifact.html)
Lo mismo que «De molde» (motor, elenco, decorados de toda la temporada) + de-molde/src sin su guion ni su montaje (Cícero y sus hijos,
la imprenta, las calles, los insertos, la radio, el vals de los tipos) + las cosas de A.L.M.A. de «¡Protesto!» (32_alma.js)
+ src/*.js (el Eco falso, la g mellada, la Gota espía de las goteras, las patadas y la Junta)."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import J, construir, mods, prestados_t1


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='gotea-otro-dia',
        prestados=prestados_t1(sin=(J('agua-pasada', 'src', '61_lucha.js'),)),
        film=(
            mods('de-molde', 'src', sin=('06_dialogos.js', '70_pelicula.js'))
            + [J('protesto', 'src', '32_alma.js')]
            + mods('gotea-otro-dia', 'src')
        ),
    )
